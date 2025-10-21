# 🏗 Technical Architecture & Microservices Design
## Desain Arsitektur Teknis untuk Talent Management System

---

## 🎯 **ARSITEKTUR OVERVIEW**

### **Architectural Principles**
1. **Microservices Architecture**: Loosely coupled, independently deployable services
2. **API-First Design**: RESTful APIs dengan OpenAPI specification
3. **Event-Driven Architecture**: Asynchronous communication via message queues
4. **Cloud-Native**: Containerized services dengan Kubernetes orchestration
5. **Security by Design**: Zero-trust security model dengan comprehensive authentication
6. **Data Consistency**: ACID compliance dengan eventual consistency untuk performance

---

## 🏢 **MICROSERVICES BREAKDOWN**

### **1. Authentication & Authorization Service**
**Responsibility**: Centralized authentication dan authorization

**Tech Stack**:
- **Runtime**: Go 1.21+ (Golang)
- **Framework**: Fiber v2 + JWT Middleware
- **Database**: PostgreSQL (users) + Redis (sessions)
- **Authentication**: JWT-Go + OAuth2 + SAML 2.0
- **Security**: bcrypt, rate limiting, CSRF protection
- **Third-party Integration**: OAuth providers (Google, Microsoft, LinkedIn)

**API Endpoints**:
```go
// Package: auth-service
// Framework: Fiber v2

type AuthRoutes struct {
    app *fiber.App
    db  *bun.DB
    redis *redis.Client
}

// Route definitions
POST /auth/login          // User login with JWT
POST /auth/logout         // User logout with token blacklist
POST /auth/refresh        // Token refresh mechanism
POST /auth/register       // User registration with validation
POST /auth/forgot-password // Password reset with email
GET  /auth/profile        // Current user profile via JWT
PUT  /auth/change-password // Change password with validation
POST /auth/oauth/{provider} // OAuth login (Google, Microsoft)
POST /auth/integrate/{system} // Third-party system integration
```

**Database Schema (Bun ORM)**:
```go
// models/user.go
type User struct {
    bun.BaseModel `bun:"table:users,alias:u"`

    ID           string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    Email        string    `bun:"email,unique,notnull" json:"email" validate:"required,email"`
    PasswordHash string    `bun:"password_hash,notnull" json:"-"`
    FirstName    string    `bun:"first_name,notnull" json:"first_name" validate:"required"`
    LastName     string    `bun:"last_name,notnull" json:"last_name" validate:"required"`
    IsActive     bool      `bun:"is_active,default:true" json:"is_active"`
    EmailVerified bool     `bun:"email_verified,default:false" json:"email_verified"`
    LastLogin    *time.Time `bun:"last_login" json:"last_login"`
    CreatedAt    time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt    time.Time `bun:"updated_at,default:now()" json:"updated_at"`
}

// models/role.go
type Role struct {
    bun.BaseModel `bun:"table:roles,alias:r"`

    ID          string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    Name        string    `bun:"name,unique,notnull" json:"name"`
    Description string    `bun:"description" json:"description"`
    Permissions []string  `bun:"permissions,type:jsonb,default:'[]'" json:"permissions"`
    CreatedAt   time.Time `bun:"created_at,default:now()" json:"created_at"`
}

// models/user_role.go
type UserRole struct {
    bun.BaseModel `bun:"table:user_roles,alias:ur"`

    UserID     string    `bun:"user_id,pk" json:"user_id"`
    RoleID     string    `bun:"role_id,pk" json:"role_id"`
    AssignedAt time.Time `bun:"assigned_at,default:now()" json:"assigned_at"`
    
    User *User `bun:"rel:belongs-to,join:user_id=id"`
    Role *Role `bun:"rel:belongs-to,join:role_id=id"`
}
```

**Service Implementation Example**:
```go
// services/auth_service.go
type AuthService struct {
    db    *bun.DB
    redis *redis.Client
    jwtSecret string
}

func (s *AuthService) Login(ctx context.Context, req LoginRequest) (*LoginResponse, error) {
    user := new(User)
    err := s.db.NewSelect().
        Model(user).
        Where("email = ?", req.Email).
        Where("is_active = ?", true).
        Scan(ctx)
    
    if err != nil {
        return nil, fiber.NewError(fiber.StatusUnauthorized, "Invalid credentials")
    }
    
    if !CheckPasswordHash(req.Password, user.PasswordHash) {
        return nil, fiber.NewError(fiber.StatusUnauthorized, "Invalid credentials")
    }
    
    token, err := s.GenerateJWT(user)
    if err != nil {
        return nil, err
    }
    
    // Update last login
    user.LastLogin = &time.Now()
    _, err = s.db.NewUpdate().Model(user).WherePK().Exec(ctx)
    
    return &LoginResponse{
        Token: token,
        User:  user,
    }, nil
}
```

**Estimated Effort**: 100 hours (12.5 days)

### **2. User Management Service**
**Responsibility**: User profiles, personal information, preferences

**Tech Stack**:
- **Runtime**: Go 1.21+ (Golang)
- **Framework**: Fiber v2 + Custom Middleware
- **Database**: PostgreSQL + Redis (caching)
- **ORM**: Bun SQL (Fast SQL-first ORM)
- **File Storage**: MinIO/S3 (profile photos)
- **Search**: Elasticsearch (employee search)
- **Third-party Integration**: LDAP/AD sync, external HR systems

**API Endpoints**:
```go
// Package: user-service
// Framework: Fiber v2

type UserRoutes struct {
    app   *fiber.App
    db    *bun.DB
    redis *redis.Client
    s3    *s3.Client
}

GET    /users                    // List users with pagination & filters
GET    /users/{id}               // Get user by ID with relations
PUT    /users/{id}               // Update user profile with validation
DELETE /users/{id}               // Soft delete user
POST   /users/{id}/photo         // Upload profile photo to S3
GET    /users/search             // Search users with Elasticsearch
POST   /users/{id}/preferences   // Update user preferences
GET    /users/{id}/timeline      // User activity timeline
POST   /users/bulk-import        // Bulk import from third-party systems
GET    /users/export             // Export users data
```

**Bun ORM Models**:
```go
// models/user_profile.go
type UserProfile struct {
    bun.BaseModel `bun:"table:user_profiles,alias:up"`

    UserID        string     `bun:"user_id,pk" json:"user_id"`
    Phone         *string    `bun:"phone" json:"phone" validate:"omitempty,e164"`
    Address       *string    `bun:"address" json:"address"`
    DateOfBirth   *time.Time `bun:"date_of_birth" json:"date_of_birth"`
    Gender        *string    `bun:"gender" json:"gender" validate:"omitempty,oneof=male female other"`
    Nationality   *string    `bun:"nationality" json:"nationality"`
    ProfilePhotoURL *string  `bun:"profile_photo_url" json:"profile_photo_url"`
    Bio           *string    `bun:"bio" json:"bio"`
    Timezone      string     `bun:"timezone,default:'Asia/Jakarta'" json:"timezone"`
    Language      string     `bun:"language,default:'id'" json:"language"`
    Preferences   map[string]interface{} `bun:"preferences,type:jsonb,default:'{}'" json:"preferences"`
    CreatedAt     time.Time  `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt     time.Time  `bun:"updated_at,default:now()" json:"updated_at"`

    User *User `bun:"rel:belongs-to,join:user_id=id"`
}

// models/emergency_contact.go
type EmergencyContact struct {
    bun.BaseModel `bun:"table:emergency_contacts,alias:ec"`

    ID           string  `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    UserID       string  `bun:"user_id,notnull" json:"user_id"`
    Name         string  `bun:"name,notnull" json:"name" validate:"required"`
    Relationship *string `bun:"relationship" json:"relationship"`
    Phone        string  `bun:"phone,notnull" json:"phone" validate:"required,e164"`
    Email        *string `bun:"email" json:"email" validate:"omitempty,email"`
    IsPrimary    bool    `bun:"is_primary,default:false" json:"is_primary"`
    CreatedAt    time.Time `bun:"created_at,default:now()" json:"created_at"`

    User *User `bun:"rel:belongs-to,join:user_id=id"`
}
```

**Service Implementation**:
```go
// services/user_service.go
type UserService struct {
    db     *bun.DB
    redis  *redis.Client
    s3     *s3.Client
    elastic *elasticsearch.Client
}

func (s *UserService) GetUsers(ctx context.Context, req GetUsersRequest) (*GetUsersResponse, error) {
    var users []User
    
    query := s.db.NewSelect().
        Model(&users).
        Relation("UserProfile").
        Limit(req.Limit).
        Offset(req.Offset)
    
    if req.Search != "" {
        query = query.Where("first_name ILIKE ? OR last_name ILIKE ? OR email ILIKE ?", 
            "%"+req.Search+"%", "%"+req.Search+"%", "%"+req.Search+"%")
    }
    
    if req.IsActive != nil {
        query = query.Where("is_active = ?", *req.IsActive)
    }
    
    err := query.Scan(ctx)
    if err != nil {
        return nil, err
    }
    
    total, err := s.db.NewSelect().Model((*User)(nil)).Count(ctx)
    if err != nil {
        return nil, err
    }
    
    return &GetUsersResponse{
        Users: users,
        Total: total,
        Page:  req.Page,
        Limit: req.Limit,
    }, nil
}

func (s *UserService) UploadPhoto(ctx context.Context, userID string, file *multipart.FileHeader) (*string, error) {
    // Upload to S3/MinIO
    src, err := file.Open()
    if err != nil {
        return nil, err
    }
    defer src.Close()
    
    key := fmt.Sprintf("profiles/%s/%s", userID, file.Filename)
    
    _, err = s.s3.PutObject(ctx, &s3.PutObjectInput{
        Bucket: aws.String("talent-management"),
        Key:    aws.String(key),
        Body:   src,
        ContentType: aws.String(file.Header.Get("Content-Type")),
    })
    
    if err != nil {
        return nil, err
    }
    
    photoURL := fmt.Sprintf("https://cdn.talent-management.com/%s", key)
    
    // Update user profile
    _, err = s.db.NewUpdate().
        Model((*UserProfile)(nil)).
        Set("profile_photo_url = ?", photoURL).
        Where("user_id = ?", userID).
        Exec(ctx)
    
    return &photoURL, err
}
```
CREATE TABLE user_profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  phone VARCHAR(20),
  address TEXT,
  date_of_birth DATE,
  gender VARCHAR(10),
  nationality VARCHAR(50),
  profile_photo_url TEXT,
  bio TEXT,
  timezone VARCHAR(50) DEFAULT 'Asia/Jakarta',
  language VARCHAR(10) DEFAULT 'id',
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Emergency contacts
CREATE TABLE emergency_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  relationship VARCHAR(50),
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255),
  is_primary BOOLEAN DEFAULT false
);
```

**Estimated Effort**: 100 hours (12.5 days)

### **3. Organization Management Service**
**Responsibility**: Company structure, departments, positions, hierarchy

**Tech Stack**:
- **Runtime**: Node.js dengan TypeScript
- **Framework**: NestJS + Prisma ORM
- **Database**: PostgreSQL (hierarchical data)
- **Cache**: Redis (org chart caching)
- **Search**: Elasticsearch (department search)

**API Endpoints**:
```typescript
GET    /organizations            // List organizations
GET    /organizations/{id}       // Get organization details
POST   /organizations            // Create organization
PUT    /organizations/{id}       // Update organization

**API Endpoints**:
```go
// Package: organization-service
// Framework: Fiber v2

type OrganizationRoutes struct {
    app   *fiber.App
    db    *bun.DB
    redis *redis.Client
    ldap  *ldap.Conn
}

GET    /organizations            // List organizations with hierarchy
GET    /organizations/{id}       // Get organization details
POST   /organizations            // Create organization
PUT    /organizations/{id}       // Update organization
DELETE /organizations/{id}       // Soft delete organization

GET    /departments              // List departments with filters
POST   /departments              // Create department
GET    /departments/{id}         // Get department details with employees
PUT    /departments/{id}         // Update department
DELETE /departments/{id}         // Delete department
GET    /departments/{id}/hierarchy // Get department hierarchy tree

GET    /positions               // List positions with requirements
POST   /positions               // Create position
GET    /positions/{id}          // Get position details
PUT    /positions/{id}          // Update position
DELETE /positions/{id}          // Delete position

GET    /org-chart               // Get complete organization chart
GET    /hierarchy/{employeeId}  // Get employee hierarchy path
POST   /sync/active-directory   // Sync from Active Directory
GET    /export/org-structure    // Export organization structure
```

**Bun ORM Models dengan Hierarchy Support**:
```go
// models/organization.go
type Organization struct {
    bun.BaseModel `bun:"table:organizations,alias:o"`

    ID              string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    Name            string    `bun:"name,notnull" json:"name" validate:"required"`
    Code            *string   `bun:"code,unique" json:"code"`
    Description     *string   `bun:"description" json:"description"`
    LogoURL         *string   `bun:"logo_url" json:"logo_url"`
    Address         *string   `bun:"address" json:"address"`
    EstablishedDate *time.Time `bun:"established_date" json:"established_date"`
    TotalEmployees  int       `bun:"total_employees,default:0" json:"total_employees"`
    IsActive        bool      `bun:"is_active,default:true" json:"is_active"`
    CreatedAt       time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt       time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    Departments []*Department `bun:"rel:has-many,join:id=organization_id"`
}

// models/department.go  
type Department struct {
    bun.BaseModel `bun:"table:departments,alias:d"`

    ID                 string     `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    OrganizationID     string     `bun:"organization_id,notnull" json:"organization_id"`
    ParentDepartmentID *string    `bun:"parent_department_id" json:"parent_department_id"`
    Name               string     `bun:"name,notnull" json:"name" validate:"required"`
    Code               *string    `bun:"code" json:"code"`
    Description        *string    `bun:"description" json:"description"`
    ManagerID          *string    `bun:"manager_id" json:"manager_id"`
    Budget             *float64   `bun:"budget,type:decimal(15,2)" json:"budget"`
    EmployeeCount      int        `bun:"employee_count,default:0" json:"employee_count"`
    Level              int        `bun:"level,default:1" json:"level"`
    Path               string     `bun:"path" json:"path"` // Materialized path for efficient queries
    IsActive           bool       `bun:"is_active,default:true" json:"is_active"`
    CreatedAt          time.Time  `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt          time.Time  `bun:"updated_at,default:now()" json:"updated_at"`

    Organization     *Organization `bun:"rel:belongs-to,join:organization_id=id"`
    ParentDepartment *Department   `bun:"rel:belongs-to,join:parent_department_id=id"`
    Manager          *Employee     `bun:"rel:belongs-to,join:manager_id=id"`
    SubDepartments   []*Department `bun:"rel:has-many,join:id=parent_department_id"`
    Positions        []*Position   `bun:"rel:has-many,join:id=department_id"`
    Employees        []*Employee   `bun:"rel:has-many,join:id=department_id"`
}

// models/position.go
type Position struct {
    bun.BaseModel `bun:"table:positions,alias:p"`

    ID             string                 `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    DepartmentID   string                 `bun:"department_id,notnull" json:"department_id"`
    Title          string                 `bun:"title,notnull" json:"title" validate:"required"`
    Code           *string                `bun:"code" json:"code"`
    Description    *string                `bun:"description" json:"description"`
    Level          *string                `bun:"level" json:"level"` // Junior, Senior, Lead, Manager, Director
    MinSalary      *float64               `bun:"min_salary,type:decimal(15,2)" json:"min_salary"`
    MaxSalary      *float64               `bun:"max_salary,type:decimal(15,2)" json:"max_salary"`
    Requirements   []string               `bun:"requirements,type:jsonb,default:'[]'" json:"requirements"`
    Responsibilities []string             `bun:"responsibilities,type:jsonb,default:'[]'" json:"responsibilities"`
    IsActive       bool                   `bun:"is_active,default:true" json:"is_active"`
    CreatedAt      time.Time              `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt      time.Time              `bun:"updated_at,default:now()" json:"updated_at"`

    Department *Department `bun:"rel:belongs-to,join:department_id=id"`
    Employees  []*Employee `bun:"rel:has-many,join:id=position_id"`
}
```

**Service Implementation dengan Hierarchy Logic**:
```go
// services/organization_service.go
type OrganizationService struct {
    db     *bun.DB
    redis  *redis.Client
    ldap   *ldap.Conn
}

func (s *OrganizationService) GetOrgChart(ctx context.Context, orgID string) (*OrgChartResponse, error) {
    // Check cache first
    cacheKey := fmt.Sprintf("org_chart:%s", orgID)
    cached, err := s.redis.Get(ctx, cacheKey).Result()
    if err == nil {
        var chart OrgChartResponse
        json.Unmarshal([]byte(cached), &chart)
        return &chart, nil
    }
    
    var departments []Department
    err = s.db.NewSelect().
        Model(&departments).
        Relation("Manager").
        Relation("Employees").
        Where("organization_id = ?", orgID).
        Where("is_active = ?", true).
        Order("level ASC", "name ASC").
        Scan(ctx)
    
    if err != nil {
        return nil, err
    }
    
    // Build hierarchy tree
    chart := s.buildHierarchyTree(departments)
    
    // Cache for 1 hour
    chartJSON, _ := json.Marshal(chart)
    s.redis.Set(ctx, cacheKey, chartJSON, time.Hour)
    
    return chart, nil
}

func (s *OrganizationService) buildHierarchyTree(departments []Department) *OrgChartResponse {
    // Implementation for building hierarchical tree structure
    // Using materialized path for efficient hierarchy queries
    nodeMap := make(map[string]*OrgNode)
    var rootNodes []*OrgNode
    
    for _, dept := range departments {
        node := &OrgNode{
            ID:            dept.ID,
            Name:          dept.Name,
            ManagerID:     dept.ManagerID,
            EmployeeCount: dept.EmployeeCount,
            Level:         dept.Level,
            Children:      []*OrgNode{},
        }
        nodeMap[dept.ID] = node
        
        if dept.ParentDepartmentID == nil {
            rootNodes = append(rootNodes, node)
        }
    }
    
    // Build parent-child relationships
    for _, dept := range departments {
        if dept.ParentDepartmentID != nil {
            parent := nodeMap[*dept.ParentDepartmentID]
            child := nodeMap[dept.ID]
            if parent != nil && child != nil {
                parent.Children = append(parent.Children, child)
            }
        }
    }
    
    return &OrgChartResponse{
        Nodes: rootNodes,
        Total: len(departments),
    }
}

func (s *OrganizationService) SyncFromActiveDirectory(ctx context.Context) error {
    // Active Directory integration
    searchRequest := ldap.NewSearchRequest(
        "ou=departments,dc=company,dc=com",
        ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false,
        "(&(objectClass=organizationalUnit))",
        []string{"name", "description", "manager"},
        nil,
    )
    
    sr, err := s.ldap.Search(searchRequest)
    if err != nil {
        return err
    }
    
    for _, entry := range sr.Entries {
        dept := &Department{
            Name:        entry.GetAttributeValue("name"),
            Description: &entry.GetAttributeValue("description"),
            // Process manager and other attributes
        }
        
        err = s.CreateOrUpdateDepartment(ctx, dept)
        if err != nil {
            log.Error().Err(err).Msg("Failed to sync department from AD")
        }
    }
    
    return nil
}
```

**Third-party Integration**:
```go
// integrations/sap_successfactors.go
type SuccessFactorsIntegration struct {
    service *OrganizationService
    config  *IntegrationConfig
}

func (s *SuccessFactorsIntegration) SyncOrgStructure(ctx context.Context) error {
    // SuccessFactors API integration for org structure
    client := successfactors.NewClient(s.config.SuccessFactors.APIKey)
    
    // Sync departments
    departments, err := client.GetDepartments(ctx)
    if err != nil {
        return err
    }
    
    for _, dept := range departments {
        department := &Department{
            Name:        dept.Name,
            Code:        &dept.Code,
            Description: &dept.Description,
            IsActive:    dept.Status == "Active",
        }
        
        err = s.service.CreateOrUpdateDepartment(ctx, department)
        if err != nil {
            log.Error().Err(err).Msg("Failed to sync department from SuccessFactors")
        }
    }
    
    return nil
}
```

**Estimated Effort**: 140 hours (17.5 days)

### **4. Employee/Talent Service**
**Responsibility**: Employee data, employment history, skills, performance

**Tech Stack**:
- **Runtime**: Go 1.21+ (Golang)
- **Framework**: Fiber v2 + Custom Search Middleware
- **Database**: PostgreSQL (main), MongoDB (skills & competencies)
- **ORM**: Bun SQL + MongoDB Driver
- **Cache**: Redis (employee search hasil)
- **Search**: Elasticsearch (talent search & matching)
- **File Storage**: MinIO (documents, CV)
- **Third-party Integration**: LinkedIn API, Indeed API, Workday, BambooHR

**API Endpoints**:
```go
// Package: employee-service
// Framework: Fiber v2

type EmployeeRoutes struct {
    app         *fiber.App
    db          *bun.DB
    mongoClient *mongo.Client
    redis       *redis.Client
    minio       *minio.Client
    es          *elasticsearch.Client
}

GET    /employees                // List employees with advanced filtering
GET    /employees/{id}           // Get employee details with full profile
POST   /employees                // Create employee
PUT    /employees/{id}           // Update employee
DELETE /employees/{id}           // Soft delete employee
GET    /employees/{id}/timeline  // Get employment timeline

POST   /employees/{id}/skills    // Add skills to employee
PUT    /employees/{id}/skills/{skillId} // Update skill proficiency
DELETE /employees/{id}/skills/{skillId} // Remove skill

GET    /employees/{id}/performance // Get performance history
POST   /employees/{id}/performance // Add performance record

GET    /employees/search         // Advanced talent search
POST   /employees/bulk-import    // Bulk import from CSV/Excel
GET    /employees/export         // Export employee data

POST   /sync/linkedin           // Sync profiles from LinkedIn
POST   /sync/workday           // Sync from Workday
GET    /talent-pool            // Get available talent pool
POST   /talent-matching        // Match talents to positions
```

**Bun ORM Models + MongoDB Schema**:
```go
// models/employee.go (PostgreSQL via Bun)
type Employee struct {
    bun.BaseModel `bun:"table:employees,alias:e"`

    ID               string     `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    UserID           string     `bun:"user_id,notnull,unique" json:"user_id"`
    EmployeeID       string     `bun:"employee_id,notnull,unique" json:"employee_id" validate:"required"`
    OrganizationID   string     `bun:"organization_id,notnull" json:"organization_id"`
    DepartmentID     *string    `bun:"department_id" json:"department_id"`
    PositionID       *string    `bun:"position_id" json:"position_id"`
    ManagerID        *string    `bun:"manager_id" json:"manager_id"`
    
    // Personal Information
    FirstName        string     `bun:"first_name,notnull" json:"first_name" validate:"required"`
    LastName         string     `bun:"last_name,notnull" json:"last_name" validate:"required"`
    FullName         string     `bun:"full_name" json:"full_name"`
    Email            string     `bun:"email,notnull,unique" json:"email" validate:"required,email"`
    Phone            *string    `bun:"phone" json:"phone"`
    DateOfBirth      *time.Time `bun:"date_of_birth" json:"date_of_birth"`
    Gender           *string    `bun:"gender" json:"gender"`
    Address          *string    `bun:"address" json:"address"`
    
    // Employment Details
    HireDate         time.Time  `bun:"hire_date,notnull" json:"hire_date"`
    EmploymentType   string     `bun:"employment_type,default:'FULL_TIME'" json:"employment_type"` // FULL_TIME, PART_TIME, CONTRACT, INTERN
    EmploymentStatus string     `bun:"employment_status,default:'ACTIVE'" json:"employment_status"` // ACTIVE, INACTIVE, TERMINATED, RESIGNED
    Salary           *float64   `bun:"salary,type:decimal(15,2)" json:"salary"`
    Currency         string     `bun:"currency,default:'IDR'" json:"currency"`
    
    // Work Information
    WorkLocation     *string    `bun:"work_location" json:"work_location"`
    WorkArrangement  string     `bun:"work_arrangement,default:'OFFICE'" json:"work_arrangement"` // OFFICE, REMOTE, HYBRID
    ReportsToID      *string    `bun:"reports_to_id" json:"reports_to_id"`
    
    // System Fields
    IsActive         bool       `bun:"is_active,default:true" json:"is_active"`
    LastLoginAt      *time.Time `bun:"last_login_at" json:"last_login_at"`
    ProfilePhotoURL  *string    `bun:"profile_photo_url" json:"profile_photo_url"`
    CreatedAt        time.Time  `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt        time.Time  `bun:"updated_at,default:now()" json:"updated_at"`
    
    // Relations
    User         *User         `bun:"rel:belongs-to,join:user_id=id"`
    Organization *Organization `bun:"rel:belongs-to,join:organization_id=id"`
    Department   *Department   `bun:"rel:belongs-to,join:department_id=id"`
    Position     *Position     `bun:"rel:belongs-to,join:position_id=id"`
    Manager      *Employee     `bun:"rel:belongs-to,join:manager_id=id"`
    Subordinates []*Employee   `bun:"rel:has-many,join:id=manager_id"`
    
    // MongoDB references for complex data
    SkillsProfileID      *string `bun:"skills_profile_id" json:"skills_profile_id"`
    PerformanceProfileID *string `bun:"performance_profile_id" json:"performance_profile_id"`
}

// MongoDB Models for complex/nested data
type SkillsProfile struct {
    ID           primitive.ObjectID `bson:"_id,omitempty" json:"id"`
    EmployeeID   string            `bson:"employee_id" json:"employee_id"`
    Skills       []EmployeeSkill   `bson:"skills" json:"skills"`
    Competencies []Competency      `bson:"competencies" json:"competencies"`
    Certifications []Certification `bson:"certifications" json:"certifications"`
    Education    []Education       `bson:"education" json:"education"`
    Experience   []WorkExperience  `bson:"experience" json:"experience"`
    UpdatedAt    time.Time         `bson:"updated_at" json:"updated_at"`
}

type EmployeeSkill struct {
    SkillID      string    `bson:"skill_id" json:"skill_id"`
    SkillName    string    `bson:"skill_name" json:"skill_name"`
    Category     string    `bson:"category" json:"category"` // TECHNICAL, SOFT, LEADERSHIP
    Proficiency  int       `bson:"proficiency" json:"proficiency"` // 1-5 scale
    YearsExp     *int      `bson:"years_experience" json:"years_experience"`
    LastUsed     *time.Time `bson:"last_used" json:"last_used"`
    Verified     bool      `bson:"verified" json:"verified"`
    VerifiedBy   *string   `bson:"verified_by" json:"verified_by"`
    VerifiedDate *time.Time `bson:"verified_date" json:"verified_date"`
}

type Certification struct {
    ID           string     `bson:"id" json:"id"`
    Name         string     `bson:"name" json:"name"`
    IssuingOrg   string     `bson:"issuing_organization" json:"issuing_organization"`
    IssueDate    time.Time  `bson:"issue_date" json:"issue_date"`
    ExpiryDate   *time.Time `bson:"expiry_date" json:"expiry_date"`
    CredentialID *string    `bson:"credential_id" json:"credential_id"`
    CredentialURL *string   `bson:"credential_url" json:"credential_url"`
    IsActive     bool       `bson:"is_active" json:"is_active"`
}

type Education struct {
    ID           string    `bson:"id" json:"id"`
    Institution  string    `bson:"institution" json:"institution"`
    Degree       string    `bson:"degree" json:"degree"`
    FieldOfStudy *string   `bson:"field_of_study" json:"field_of_study"`
    StartDate    time.Time `bson:"start_date" json:"start_date"`
    EndDate      *time.Time `bson:"end_date" json:"end_date"`
    GPA          *float64  `bson:"gpa" json:"gpa"`
    MaxGPA       *float64  `bson:"max_gpa" json:"max_gpa"`
    IsCompleted  bool      `bson:"is_completed" json:"is_completed"`
}

type WorkExperience struct {
    ID          string     `bson:"id" json:"id"`
    Company     string     `bson:"company" json:"company"`
    JobTitle    string     `bson:"job_title" json:"job_title"`
    Description *string    `bson:"description" json:"description"`
    StartDate   time.Time  `bson:"start_date" json:"start_date"`
    EndDate     *time.Time `bson:"end_date" json:"end_date"`
    IsCurrent   bool       `bson:"is_current" json:"is_current"`
    Location    *string    `bson:"location" json:"location"`
    Skills      []string   `bson:"skills" json:"skills"`
}
```

**Service Implementation dengan Advanced Search**:
```go
// services/employee_service.go
type EmployeeService struct {
    db          *bun.DB
    mongoClient *mongo.Client
    redis       *redis.Client
    es          *elasticsearch.Client
    minio       *minio.Client
    linkedin    *linkedin.Client
}

func (s *EmployeeService) SearchTalents(ctx context.Context, req *TalentSearchRequest) (*TalentSearchResponse, error) {
    // Build Elasticsearch query
    query := map[string]interface{}{
        "bool": map[string]interface{}{
            "must": []map[string]interface{}{},
            "filter": []map[string]interface{}{},
        },
    }
    
    // Add skill filters
    if len(req.RequiredSkills) > 0 {
        skillQuery := map[string]interface{}{
            "nested": map[string]interface{}{
                "path": "skills",
                "query": map[string]interface{}{
                    "bool": map[string]interface{}{
                        "should": []map[string]interface{}{},
                    },
                },
            },
        }
        
        for _, skill := range req.RequiredSkills {
            skillQuery["nested"].(map[string]interface{})["query"].(map[string]interface{})["bool"].(map[string]interface{})["should"] = append(
                skillQuery["nested"].(map[string]interface{})["query"].(map[string]interface{})["bool"].(map[string]interface{})["should"].([]map[string]interface{}),
                map[string]interface{}{
                    "bool": map[string]interface{}{
                        "must": []map[string]interface{}{
                            {"match": map[string]interface{}{"skills.skill_name": skill.Name}},
                            {"range": map[string]interface{}{"skills.proficiency": map[string]interface{}{"gte": skill.MinProficiency}}},
                        },
                    },
                },
            )
        }
        
        query["bool"].(map[string]interface{})["must"] = append(
            query["bool"].(map[string]interface{})["must"].([]map[string]interface{}),
            skillQuery,
        )
    }
    
    // Add department filter
    if req.DepartmentID != "" {
        query["bool"].(map[string]interface{})["filter"] = append(
            query["bool"].(map[string]interface{})["filter"].([]map[string]interface{}),
            map[string]interface{}{"term": map[string]interface{}{"department_id": req.DepartmentID}},
        )
    }
    
    // Add experience filter
    if req.MinExperience > 0 {
        query["bool"].(map[string]interface{})["filter"] = append(
            query["bool"].(map[string]interface{})["filter"].([]map[string]interface{}),
            map[string]interface{}{"range": map[string]interface{}{"years_experience": map[string]interface{}{"gte": req.MinExperience}}},
        )
    }
    
    // Execute search
    searchBody := map[string]interface{}{
        "query": query,
        "size":  req.Size,
        "from":  req.From,
        "sort": []map[string]interface{}{
            {"_score": map[string]interface{}{"order": "desc"}},
            {"hire_date": map[string]interface{}{"order": "desc"}},
        },
    }
    
    searchResult, err := s.es.Search(
        s.es.Search.WithContext(ctx),
        s.es.Search.WithIndex("employees"),
        s.es.Search.WithBody(strings.NewReader(jsonEncode(searchBody))),
    )
    
    if err != nil {
        return nil, err
    }
    
    // Parse results and build response
    return s.parseSearchResults(searchResult)
}

func (s *EmployeeService) SyncFromLinkedIn(ctx context.Context, employeeID string) error {
    // LinkedIn API integration for profile sync
    profile, err := s.linkedin.GetProfile(ctx, employeeID)
    if err != nil {
        return err
    }
    
    // Update skills profile in MongoDB
    skillsCollection := s.mongoClient.Database("talent_db").Collection("skills_profiles")
    
    var skills []EmployeeSkill
    for _, skill := range profile.Skills {
        skills = append(skills, EmployeeSkill{
            SkillName:   skill.Name,
            Category:    skill.Category,
            Proficiency: skill.Level,
            Verified:    false,
        })
    }
    
    update := bson.M{
        "$set": bson.M{
            "skills":     skills,
            "updated_at": time.Now(),
        },
    }
    
    _, err = skillsCollection.UpdateOne(
        ctx,
        bson.M{"employee_id": employeeID},
        update,
        options.Update().SetUpsert(true),
    )
    
    return err
}

func (s *EmployeeService) MatchTalentToPosition(ctx context.Context, positionID string) (*TalentMatchResponse, error) {
    // Get position requirements
    var position Position
    err := s.db.NewSelect().
        Model(&position).
        Where("id = ?", positionID).
        Scan(ctx)
    
    if err != nil {
        return nil, err
    }
    
    // Build search criteria based on position requirements
    searchReq := &TalentSearchRequest{
        RequiredSkills: parseSkillRequirements(position.Requirements),
        DepartmentID:   position.DepartmentID,
        Size:          50,
    }
    
    talents, err := s.SearchTalents(ctx, searchReq)
    if err != nil {
        return nil, err
    }
    
    // Calculate match scores
    matches := s.calculateMatchScores(talents.Results, position)
    
    return &TalentMatchResponse{
        PositionID: positionID,
        Matches:    matches,
        Total:      len(matches),
    }, nil
}
```

**Tech Stack**:
- **Runtime**: Node.js dengan TypeScript
- **Framework**: Fastify + Prisma
- **Database**: PostgreSQL + MongoDB (documents)
- **File Storage**: MinIO (documents, certificates)
- **Analytics**: ClickHouse (performance analytics)

**API Endpoints**:
```typescript
GET    /employees               // List employees with filters
GET    /employees/{id}          // Get employee details
POST   /employees               // Create employee record
PUT    /employees/{id}          // Update employee
DELETE /employees/{id}          // Terminate employee

GET    /employees/{id}/skills   // Get employee skills
POST   /employees/{id}/skills   // Add/update skills
DELETE /employees/{id}/skills/{skillId} // Remove skill

GET    /employees/{id}/documents // Get employee documents
POST   /employees/{id}/documents // Upload document
DELETE /employees/{id}/documents/{docId} // Delete document

GET    /employees/{id}/performance // Get performance history
POST   /employees/{id}/performance // Add performance record

GET    /skills                  // List all skills
POST   /skills                  // Create new skill
GET    /skills/categories       // Get skill categories
```

**Database Schema**:
```sql
-- Employee records
CREATE TABLE employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  employee_number VARCHAR(50) UNIQUE NOT NULL,
  organization_id UUID REFERENCES organizations(id),
  department_id UUID REFERENCES departments(id),
  position_id UUID REFERENCES positions(id),
  manager_id UUID REFERENCES employees(id),
  hire_date DATE NOT NULL,
  termination_date DATE,
  employment_status VARCHAR(20) DEFAULT 'active', -- active, terminated, suspended
  employment_type VARCHAR(20) DEFAULT 'permanent', -- permanent, contract, intern
  salary DECIMAL(15,2),
  work_location VARCHAR(100),
  work_schedule VARCHAR(50), -- full-time, part-time, flexible
  probation_end_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Skills and competencies
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(100), -- Technical, Soft Skills, Leadership, etc.
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE employee_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  proficiency_level INTEGER CHECK (proficiency_level BETWEEN 1 AND 5),
  years_of_experience INTEGER DEFAULT 0,
  last_assessed_date DATE,
  certified BOOLEAN DEFAULT false,
  assessor_id UUID REFERENCES employees(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(employee_id, skill_id)
);

-- Employee documents
CREATE TABLE employee_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  document_type VARCHAR(100), -- CV, Certificate, Contract, etc.
  document_name VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  file_size INTEGER,
  mime_type VARCHAR(100),
  uploaded_by UUID REFERENCES users(id),
  expiry_date DATE,
  is_confidential BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Estimated Effort**: 160 hours (20 days)

### **5. Performance Management Service**
**Responsibility**: Performance reviews, goals, feedback, ratings

**Tech Stack**:
- **Runtime**: Go 1.21+ (Golang)
- **Framework**: Fiber v2 + Real-time WebSocket
- **Database**: PostgreSQL (reviews), MongoDB (feedback data)
- **ORM**: Bun SQL + MongoDB Driver
- **Cache**: Redis (performance metrics)
- **Analytics**: ClickHouse (performance analytics)
- **Third-party Integration**: 15Five, Lattice, Culture Amp, Microsoft Viva

**API Endpoints**:
```go
// Package: performance-service
// Framework: Fiber v2

type PerformanceRoutes struct {
    app         *fiber.App
    db          *bun.DB
    mongoClient *mongo.Client
    redis       *redis.Client
    clickhouse  *clickhouse.Client
    websocket   *websocket.Upgrader
}

// Performance Reviews
GET    /performance/reviews             // List reviews with filters
GET    /performance/reviews/{id}        // Get review details
POST   /performance/reviews             // Create review cycle
PUT    /performance/reviews/{id}        // Update review
DELETE /performance/reviews/{id}        // Delete review

// Goals Management
GET    /performance/goals               // List goals by employee/team
POST   /performance/goals               // Create new goal
GET    /performance/goals/{id}          // Get goal details with progress
PUT    /performance/goals/{id}          // Update goal
DELETE /performance/goals/{id}          // Delete goal
POST   /performance/goals/{id}/progress // Update goal progress

// Feedback System
GET    /performance/feedback            // List feedback (given/received)
POST   /performance/feedback            // Give feedback
GET    /performance/feedback/{id}       // Get feedback details
PUT    /performance/feedback/{id}       // Update feedback
DELETE /performance/feedback/{id}       // Delete feedback

// Performance Analytics
GET    /performance/analytics/overview  // Performance overview dashboard
GET    /performance/analytics/trends    // Performance trends analysis
GET    /performance/analytics/ratings   // Rating distributions
GET    /performance/analytics/goals     // Goal completion analytics

// Real-time Features
GET    /performance/notifications       // Get performance notifications
POST   /performance/reminders          // Create performance reminders
GET    /ws/performance                 // WebSocket for real-time updates

// Third-party Integrations
POST   /sync/15five                    // Sync from 15Five
POST   /sync/lattice                   // Sync from Lattice
POST   /sync/culture-amp               // Sync from Culture Amp
```

**Bun ORM Models untuk Performance**:
```go
// models/performance_review.go
type PerformanceReview struct {
    bun.BaseModel `bun:"table:performance_reviews,alias:pr"`

    ID               string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    EmployeeID       string    `bun:"employee_id,notnull" json:"employee_id"`
    ReviewerID       string    `bun:"reviewer_id,notnull" json:"reviewer_id"`
    ReviewCycleID    string    `bun:"review_cycle_id,notnull" json:"review_cycle_id"`
    
    // Review Details
    ReviewType       string    `bun:"review_type,notnull" json:"review_type"` // ANNUAL, QUARTERLY, PROBATION, EXIT
    ReviewPeriodFrom time.Time `bun:"review_period_from" json:"review_period_from"`
    ReviewPeriodTo   time.Time `bun:"review_period_to" json:"review_period_to"`
    
    // Ratings (1-5 scale)
    OverallRating    *float64  `bun:"overall_rating,type:decimal(3,2)" json:"overall_rating"`
    TechnicalRating  *float64  `bun:"technical_rating,type:decimal(3,2)" json:"technical_rating"`
    LeadershipRating *float64  `bun:"leadership_rating,type:decimal(3,2)" json:"leadership_rating"`
    CommunicationRating *float64 `bun:"communication_rating,type:decimal(3,2)" json:"communication_rating"`
    TeamworkRating   *float64  `bun:"teamwork_rating,type:decimal(3,2)" json:"teamwork_rating"`
    
    // Status & Workflow
    Status           string    `bun:"status,default:'DRAFT'" json:"status"` // DRAFT, SUBMITTED, REVIEWED, APPROVED, COMPLETED
    IsCompleted      bool      `bun:"is_completed,default:false" json:"is_completed"`
    CompletedAt      *time.Time `bun:"completed_at" json:"completed_at"`
    DueDate          time.Time `bun:"due_date" json:"due_date"`
    
    // Comments
    SelfReviewComment    *string `bun:"self_review_comment" json:"self_review_comment"`
    ManagerComment       *string `bun:"manager_comment" json:"manager_comment"`
    DevelopmentPlan      *string `bun:"development_plan" json:"development_plan"`
    ActionItems          []string `bun:"action_items,type:jsonb,default:'[]'" json:"action_items"`
    
    CreatedAt        time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt        time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Employee    *Employee    `bun:"rel:belongs-to,join:employee_id=id"`
    Reviewer    *Employee    `bun:"rel:belongs-to,join:reviewer_id=id"`
    ReviewCycle *ReviewCycle `bun:"rel:belongs-to,join:review_cycle_id=id"`
    
    // MongoDB reference for detailed feedback
    DetailedFeedbackID *string `bun:"detailed_feedback_id" json:"detailed_feedback_id"`
}

// models/goal.go
type Goal struct {
    bun.BaseModel `bun:"table:goals,alias:g"`

    ID           string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    EmployeeID   string    `bun:"employee_id,notnull" json:"employee_id"`
    ManagerID    *string   `bun:"manager_id" json:"manager_id"`
    
    // Goal Details
    Title        string    `bun:"title,notnull" json:"title" validate:"required"`
    Description  *string   `bun:"description" json:"description"`
    Category     string    `bun:"category,default:'PERFORMANCE'" json:"category"` // PERFORMANCE, DEVELOPMENT, PERSONAL
    Priority     string    `bun:"priority,default:'MEDIUM'" json:"priority"` // LOW, MEDIUM, HIGH, CRITICAL
    
    // SMART Goals
    Specific     *string   `bun:"specific" json:"specific"`
    Measurable   *string   `bun:"measurable" json:"measurable"`
    Achievable   *string   `bun:"achievable" json:"achievable"`
    Relevant     *string   `bun:"relevant" json:"relevant"`
    TimeBound    *string   `bun:"time_bound" json:"time_bound"`
    
    // Progress Tracking
    TargetValue      *float64  `bun:"target_value,type:decimal(10,2)" json:"target_value"`
    CurrentValue     *float64  `bun:"current_value,type:decimal(10,2),default:0" json:"current_value"`
    Unit             *string   `bun:"unit" json:"unit"` // %, count, hours, etc.
    ProgressPercent  int       `bun:"progress_percent,default:0" json:"progress_percent"`
    
    // Timeline
    StartDate    time.Time `bun:"start_date,notnull" json:"start_date"`
    TargetDate   time.Time `bun:"target_date,notnull" json:"target_date"`
    CompletedAt  *time.Time `bun:"completed_at" json:"completed_at"`
    
    // Status
    Status       string    `bun:"status,default:'ACTIVE'" json:"status"` // ACTIVE, COMPLETED, PAUSED, CANCELLED
    IsCompleted  bool      `bun:"is_completed,default:false" json:"is_completed"`
    
    CreatedAt    time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt    time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Employee *Employee `bun:"rel:belongs-to,join:employee_id=id"`
    Manager  *Employee `bun:"rel:belongs-to,join:manager_id=id"`
    Updates  []*GoalUpdate `bun:"rel:has-many,join:id=goal_id"`
}
```

**Service Implementation dengan Real-time Features**:
```go
// services/performance_service.go
type PerformanceService struct {
    db         *bun.DB
    mongoClient *mongo.Client
    redis      *redis.Client
    clickhouse *clickhouse.Client
    websocket  *websocket.Upgrader
    pubsub     *redis.PubSub
}

func (s *PerformanceService) CreateGoal(ctx context.Context, goal *Goal) error {
    // Create goal
    _, err := s.db.NewInsert().Model(goal).Exec(ctx)
    if err != nil {
        return err
    }
    
    // Send real-time notification
    notification := &PerformanceNotification{
        Type:       "GOAL_CREATED",
        EmployeeID: goal.EmployeeID,
        GoalID:     goal.ID,
        Message:    fmt.Sprintf("New goal created: %s", goal.Title),
        CreatedAt:  time.Now(),
    }
    
    s.sendRealtimeNotification(ctx, notification)
    
    // Cache goal for quick access
    goalJSON, _ := json.Marshal(goal)
    s.redis.Set(ctx, fmt.Sprintf("goal:%s", goal.ID), goalJSON, 24*time.Hour)
    
    return nil
}

func (s *PerformanceService) UpdateGoalProgress(ctx context.Context, goalID string, update *GoalUpdate) error {
    // Begin transaction
    tx, err := s.db.BeginTx(ctx, nil)
    if err != nil {
        return err
    }
    defer tx.Rollback()
    
    // Get current goal
    var goal Goal
    err = tx.NewSelect().Model(&goal).Where("id = ?", goalID).Scan(ctx)
    if err != nil {
        return err
    }
    
    // Update goal progress
    update.PreviousValue = goal.CurrentValue
    goal.CurrentValue = update.NewValue
    
    // Calculate progress percentage
    if goal.TargetValue != nil && *goal.TargetValue > 0 {
        progress := (*goal.CurrentValue / *goal.TargetValue) * 100
        goal.ProgressPercent = int(math.Min(progress, 100))
    }
    
    // Check if goal is completed
    if goal.ProgressPercent >= 100 && !goal.IsCompleted {
        goal.IsCompleted = true
        completedAt := time.Now()
        goal.CompletedAt = &completedAt
        goal.Status = "COMPLETED"
    }
    
    // Update goal
    _, err = tx.NewUpdate().Model(&goal).Where("id = ?", goalID).Exec(ctx)
    if err != nil {
        return err
    }
    
    // Insert goal update record
    update.GoalID = goalID
    _, err = tx.NewInsert().Model(update).Exec(ctx)
    if err != nil {
        return err
    }
    
    // Commit transaction
    err = tx.Commit()
    if err != nil {
        return err
    }
    
    // Send real-time notification
    notification := &PerformanceNotification{
        Type:       "GOAL_PROGRESS_UPDATED",
        EmployeeID: goal.EmployeeID,
        GoalID:     goalID,
        Message:    fmt.Sprintf("Goal progress updated: %d%% completed", goal.ProgressPercent),
        CreatedAt:  time.Now(),
    }
    
    s.sendRealtimeNotification(ctx, notification)
    
    // Update analytics in ClickHouse
    s.recordGoalProgressAnalytics(ctx, &goal, update)
    
    return nil
}

func (s *PerformanceService) GetPerformanceAnalytics(ctx context.Context, req *AnalyticsRequest) (*PerformanceAnalytics, error) {
    // Query ClickHouse for performance analytics
    query := `
        SELECT 
            employee_id,
            AVG(overall_rating) as avg_rating,
            COUNT(*) as review_count,
            AVG(goal_completion_rate) as avg_goal_completion,
            quartile as review_quartile
        FROM performance_analytics 
        WHERE date >= ? AND date <= ?
    `
    
    if req.DepartmentID != "" {
        query += " AND department_id = ?"
    }
    
    query += " GROUP BY employee_id, quartile ORDER BY avg_rating DESC"
    
    var params []interface{}
    params = append(params, req.StartDate, req.EndDate)
    if req.DepartmentID != "" {
        params = append(params, req.DepartmentID)
    }
    
    rows, err := s.clickhouse.Query(ctx, query, params...)
    if err != nil {
        return nil, err
    }
    defer rows.Close()
    
    var analytics PerformanceAnalytics
    for rows.Next() {
        var employeeAnalytic EmployeePerformanceAnalytic
        err := rows.Scan(
            &employeeAnalytic.EmployeeID,
            &employeeAnalytic.AvgRating,
            &employeeAnalytic.ReviewCount,
            &employeeAnalytic.AvgGoalCompletion,
            &employeeAnalytic.ReviewQuartile,
        )
        if err != nil {
            return nil, err
        }
        analytics.Employees = append(analytics.Employees, employeeAnalytic)
    }
    
    return &analytics, nil
}
```

**Third-party Integration**:
```go
// integrations/15five.go
type FifteenFiveIntegration struct {
    service *PerformanceService
    config  *IntegrationConfig
}

func (f *FifteenFiveIntegration) SyncGoalsAndOKRs(ctx context.Context) error {
    // 15Five API integration for goals and OKRs
    client := fifteenfive.NewClient(f.config.FifteenFive.APIKey)
    
    objectives, err := client.GetObjectives(ctx)
    if err != nil {
        return err
    }
    
    for _, obj := range objectives {
        goal := &Goal{
            Title:       obj.Title,
            Description: &obj.Description,
            Category:    "PERFORMANCE",
            Priority:    obj.Priority,
            StartDate:   obj.StartDate,
            TargetDate:  obj.EndDate,
        }
        
        err = f.service.CreateGoal(ctx, goal)
        if err != nil {
            log.Error().Err(err).Msg("Failed to sync goal from 15Five")
        }
    }
    
    return nil
}

// integrations/lattice.go  
type LatticeIntegration struct {
    service *PerformanceService
    config  *IntegrationConfig
}

func (l *LatticeIntegration) SyncPerformanceReviews(ctx context.Context) error {
    // Lattice API integration for performance reviews
    client := lattice.NewClient(l.config.Lattice.APIKey)
    
    reviews, err := client.GetReviews(ctx)
    if err != nil {
        return err
    }
    
    for _, review := range reviews {
        performanceReview := &PerformanceReview{
            EmployeeID:       review.EmployeeID,
            ReviewerID:       review.ReviewerID,
            ReviewType:       review.Type,
            OverallRating:    &review.OverallScore,
            SelfReviewComment: &review.SelfReview,
            ManagerComment:   &review.ManagerFeedback,
            Status:          review.Status,
        }
        
        err = l.service.CreatePerformanceReview(ctx, performanceReview)
        if err != nil {
            log.Error().Err(err).Msg("Failed to sync review from Lattice")
        }
    }
    
    return nil
}
```

**Estimated Effort**: 150 hours (18.75 days)

### **6. Career Development Service**
**Responsibility**: Career paths, skill development, learning plans, succession planning

**Tech Stack**:
- **Runtime**: Go 1.21+ (Golang)
- **Framework**: Fiber v2 + Custom ML Middleware
- **Database**: PostgreSQL (career data), Neo4j (career paths)
- **ORM**: Bun SQL + Neo4j Driver
- **ML Engine**: Go-based ML libraries + Python microservice
- **Cache**: Redis (recommendations & skill analysis)
- **Third-party Integration**: LinkedIn Learning, Coursera, Udemy, Pluralsight

**API Endpoints**:
```go
// Package: career-service
// Framework: Fiber v2

type CareerRoutes struct {
    app      *fiber.App
    db       *bun.DB
    neo4j    *neo4j.Driver
    redis    *redis.Client
    mlService *MLCareerService
}

// Career Paths & Planning
GET    /career-paths                    // List available career paths
GET    /career-paths/{id}               // Get career path details with roadmap
POST   /career-paths                    // Create new career path
PUT    /career-paths/{id}               // Update career path
DELETE /career-paths/{id}               // Delete career path

// Individual Career Plans
GET    /employees/{id}/career-plan      // Get employee's career plan
POST   /employees/{id}/career-plan      // Create career plan for employee
PUT    /employees/{id}/career-plan      // Update career plan
GET    /employees/{id}/career-history   // Get career progression history

// Skill Gap Analysis
GET    /employees/{id}/skill-gaps       // Analyze skill gaps for target role
POST   /skill-gap-analysis             // Bulk skill gap analysis
GET    /skills/trending                // Get trending skills by industry

// Career Recommendations
GET    /employees/{id}/recommendations  // Get AI-powered career recommendations
POST   /recommendations/generate       // Generate recommendations for employee
GET    /recommendations/similar-paths  // Find similar career paths

// Succession Planning
GET    /succession-plans               // List succession plans
POST   /succession-plans               // Create succession plan
GET    /succession-plans/{id}          // Get succession plan details
PUT    /succession-plans/{id}          // Update succession plan
GET    /positions/{id}/successors      // Get potential successors for position

// Mentorship & Networking
GET    /mentorship-matches/{employeeId} // Find potential mentors
POST   /mentorship-requests            // Create mentorship request
GET    /mentorship-programs            // List mentorship programs
POST   /mentorship-programs            // Create mentorship program

// Learning & Development
GET    /learning-paths                 // List learning paths by role/skill
GET    /learning-paths/{id}            // Get detailed learning path
POST   /learning-paths                 // Create custom learning path
GET    /employees/{id}/learning-progress // Get learning progress

// Third-party Integrations
POST   /sync/linkedin-learning         // Sync from LinkedIn Learning
POST   /sync/coursera                  // Sync from Coursera
POST   /sync/udemy                     // Sync from Udemy Business
```

**Bun ORM Models untuk Career Development**:
```go
// models/career_path.go
type CareerPath struct {
    bun.BaseModel `bun:"table:career_paths,alias:cp"`

    ID                string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    Name              string    `bun:"name,notnull" json:"name" validate:"required"`
    Description       *string   `bun:"description" json:"description"`
    
    // Path Details
    StartingPositionID string   `bun:"starting_position_id,notnull" json:"starting_position_id"`
    TargetPositionID   string   `bun:"target_position_id,notnull" json:"target_position_id"`
    DepartmentID       *string  `bun:"department_id" json:"department_id"`
    
    // Requirements & Duration
    MinExperienceYears int      `bun:"min_experience_years,default:0" json:"min_experience_years"`
    MaxExperienceYears *int     `bun:"max_experience_years" json:"max_experience_years"`
    EstimatedDuration  *int     `bun:"estimated_duration_months" json:"estimated_duration_months"`
    
    // Skills & Competencies
    RequiredSkills     []string `bun:"required_skills,type:jsonb,default:'[]'" json:"required_skills"`
    PreferredSkills    []string `bun:"preferred_skills,type:jsonb,default:'[]'" json:"preferred_skills"`
    CoreCompetencies   []string `bun:"core_competencies,type:jsonb,default:'[]'" json:"core_competencies"`
    
    // Path Metadata
    Difficulty         string   `bun:"difficulty,default:'MEDIUM'" json:"difficulty"` // EASY, MEDIUM, HARD, EXPERT
    Popularity         int      `bun:"popularity,default:0" json:"popularity"`
    SuccessRate        *float64 `bun:"success_rate,type:decimal(5,2)" json:"success_rate"`
    
    IsActive           bool     `bun:"is_active,default:true" json:"is_active"`
    CreatedAt          time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt          time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    StartingPosition *Position `bun:"rel:belongs-to,join:starting_position_id=id"`
    TargetPosition   *Position `bun:"rel:belongs-to,join:target_position_id=id"`
    Department       *Department `bun:"rel:belongs-to,join:department_id=id"`
    Milestones       []*CareerMilestone `bun:"rel:has-many,join:id=career_path_id"`
    
    // Neo4j reference for complex path relationships
    Neo4jNodeID      *string `bun:"neo4j_node_id" json:"neo4j_node_id"`
}

// models/career_plan.go
type CareerPlan struct {
    bun.BaseModel `bun:"table:career_plans,alias:cp"`

    ID                    string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    EmployeeID            string    `bun:"employee_id,notnull,unique" json:"employee_id"`
    CareerPathID          *string   `bun:"career_path_id" json:"career_path_id"`
    
    // Plan Details
    CurrentPositionID     string    `bun:"current_position_id,notnull" json:"current_position_id"`
    TargetPositionID      string    `bun:"target_position_id,notnull" json:"target_position_id"`
    AlternativePositions  []string  `bun:"alternative_positions,type:jsonb,default:'[]'" json:"alternative_positions"`
    
    // Timeline
    PlanStartDate         time.Time `bun:"plan_start_date,notnull" json:"plan_start_date"`
    TargetAchievementDate time.Time `bun:"target_achievement_date,notnull" json:"target_achievement_date"`
    LastReviewDate        *time.Time `bun:"last_review_date" json:"last_review_date"`
    NextReviewDate        *time.Time `bun:"next_review_date" json:"next_review_date"`
    
    // Progress Tracking
    OverallProgress       int       `bun:"overall_progress,default:0" json:"overall_progress"` // 0-100%
    CompletedMilestones   int       `bun:"completed_milestones,default:0" json:"completed_milestones"`
    TotalMilestones       int       `bun:"total_milestones,default:0" json:"total_milestones"`
    
    // Plan Status
    Status                string    `bun:"status,default:'ACTIVE'" json:"status"` // ACTIVE, PAUSED, COMPLETED, CANCELLED
    IsApproved            bool      `bun:"is_approved,default:false" json:"is_approved"`
    ApprovedBy            *string   `bun:"approved_by" json:"approved_by"`
    ApprovedAt            *time.Time `bun:"approved_at" json:"approved_at"`
    
    // Comments & Notes
    EmployeeNotes         *string   `bun:"employee_notes" json:"employee_notes"`
    ManagerNotes          *string   `bun:"manager_notes" json:"manager_notes"`
    HRNotes               *string   `bun:"hr_notes" json:"hr_notes"`
    
    CreatedAt             time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt             time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Employee        *Employee `bun:"rel:belongs-to,join:employee_id=id"`
    CareerPath      *CareerPath `bun:"rel:belongs-to,join:career_path_id=id"`
    CurrentPosition *Position `bun:"rel:belongs-to,join:current_position_id=id"`
    TargetPosition  *Position `bun:"rel:belongs-to,join:target_position_id=id"`
    ApprovedByUser  *Employee `bun:"rel:belongs-to,join:approved_by=id"`
    
    // MongoDB reference for detailed development plan
    DevelopmentPlanID *string `bun:"development_plan_id" json:"development_plan_id"`
}

// models/succession_plan.go
type SuccessionPlan struct {
    bun.BaseModel `bun:"table:succession_plans,alias:sp"`

    ID                 string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    PositionID         string    `bun:"position_id,notnull" json:"position_id"`
    CurrentIncumbentID *string   `bun:"current_incumbent_id" json:"current_incumbent_id"`
    
    // Plan Details
    PlanName           string    `bun:"plan_name,notnull" json:"plan_name" validate:"required"`
    Description        *string   `bun:"description" json:"description"`
    BusinessJustification *string `bun:"business_justification" json:"business_justification"`
    
    // Timeline & Priority
    Priority           string    `bun:"priority,default:'MEDIUM'" json:"priority"` // LOW, MEDIUM, HIGH, CRITICAL
    ExpectedVacancyDate *time.Time `bun:"expected_vacancy_date" json:"expected_vacancy_date"`
    PlanDueDate        *time.Time `bun:"plan_due_date" json:"plan_due_date"`
    
    // Requirements
    KeyRequirements    []string  `bun:"key_requirements,type:jsonb,default:'[]'" json:"key_requirements"`
    SuccessMetrics     []string  `bun:"success_metrics,type:jsonb,default:'[]'" json:"success_metrics"`
    RiskFactors        []string  `bun:"risk_factors,type:jsonb,default:'[]'" json:"risk_factors"`
    
    // Plan Status
    Status             string    `bun:"status,default:'DRAFT'" json:"status"` // DRAFT, ACTIVE, UNDER_REVIEW, APPROVED, IMPLEMENTED
    IsApproved         bool      `bun:"is_approved,default:false" json:"is_approved"`
    ApprovedBy         *string   `bun:"approved_by" json:"approved_by"`
    ApprovedAt         *time.Time `bun:"approved_at" json:"approved_at"`
    
    CreatedBy          string    `bun:"created_by,notnull" json:"created_by"`
    CreatedAt          time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt          time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Position        *Position `bun:"rel:belongs-to,join:position_id=id"`
    CurrentIncumbent *Employee `bun:"rel:belongs-to,join:current_incumbent_id=id"`
    CreatedByUser   *Employee `bun:"rel:belongs-to,join:created_by=id"`
    ApprovedByUser  *Employee `bun:"rel:belongs-to,join:approved_by=id"`
    Successors      []*SuccessionCandidate `bun:"rel:has-many,join:id=succession_plan_id"`
}

// models/succession_candidate.go
type SuccessionCandidate struct {
    bun.BaseModel `bun:"table:succession_candidates,alias:sc"`

    ID               string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    SuccessionPlanID string    `bun:"succession_plan_id,notnull" json:"succession_plan_id"`
    CandidateID      string    `bun:"candidate_id,notnull" json:"candidate_id"`
    
    // Candidate Assessment
    ReadinessLevel   string    `bun:"readiness_level,notnull" json:"readiness_level"` // READY_NOW, 1_YEAR, 2_3_YEARS, LONG_TERM
    ReadinessScore   *float64  `bun:"readiness_score,type:decimal(3,2)" json:"readiness_score"` // 0-5 scale
    RiskAssessment   string    `bun:"risk_assessment,default:'MEDIUM'" json:"risk_assessment"` // LOW, MEDIUM, HIGH
    
    // Strengths & Development Areas
    KeyStrengths     []string  `bun:"key_strengths,type:jsonb,default:'[]'" json:"key_strengths"`
    DevelopmentAreas []string  `bun:"development_areas,type:jsonb,default:'[]'" json:"development_areas"`
    DevelopmentPlan  *string   `bun:"development_plan" json:"development_plan"`
    
    // Experience & Skills
    RelevantExperience *string  `bun:"relevant_experience" json:"relevant_experience"`
    SkillGaps         []string  `bun:"skill_gaps,type:jsonb,default:'[]'" json:"skill_gaps"`
    
    // Assessment Details
    LastAssessmentDate *time.Time `bun:"last_assessment_date" json:"last_assessment_date"`
    NextAssessmentDate *time.Time `bun:"next_assessment_date" json:"next_assessment_date"`
    AssessorNotes      *string   `bun:"assessor_notes" json:"assessor_notes"`
    
    IsActive           bool      `bun:"is_active,default:true" json:"is_active"`
    CreatedAt          time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt          time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    SuccessionPlan *SuccessionPlan `bun:"rel:belongs-to,join:succession_plan_id=id"`
    Candidate      *Employee       `bun:"rel:belongs-to,join:candidate_id=id"`
}
```

**MongoDB Schema untuk Complex Career Data**:
```go
// MongoDB models for development plans and recommendations
type DevelopmentPlan struct {
    ID           primitive.ObjectID `bson:"_id,omitempty" json:"id"`
    CareerPlanID string            `bson:"career_plan_id" json:"career_plan_id"`
    EmployeeID   string            `bson:"employee_id" json:"employee_id"`
    
    // Development Activities
    LearningPaths     []LearningPathItem     `bson:"learning_paths" json:"learning_paths"`
    SkillDevelopment  []SkillDevelopmentItem `bson:"skill_development" json:"skill_development"`
    ExperienceGaps    []ExperienceGapItem    `bson:"experience_gaps" json:"experience_gaps"`
    MentorshipNeeds   []MentorshipNeed       `bson:"mentorship_needs" json:"mentorship_needs"`
    
    // Stretch Assignments
    StretchAssignments []StretchAssignment   `bson:"stretch_assignments" json:"stretch_assignments"`
    CrossFunctionalExp []CrossFunctionalExp  `bson:"cross_functional_experience" json:"cross_functional_experience"`
    
    // Timeline & Milestones
    QuarterlyMilestones []QuarterlyMilestone `bson:"quarterly_milestones" json:"quarterly_milestones"`
    
    UpdatedAt        time.Time `bson:"updated_at" json:"updated_at"`
}

type SkillDevelopmentItem struct {
    SkillID          string    `bson:"skill_id" json:"skill_id"`
    SkillName        string    `bson:"skill_name" json:"skill_name"`
    CurrentLevel     int       `bson:"current_level" json:"current_level"`
    TargetLevel      int       `bson:"target_level" json:"target_level"`
    DevelopmentMethod string   `bson:"development_method" json:"development_method"` // TRAINING, PROJECT, MENTORING, etc.
    Priority         string    `bson:"priority" json:"priority"`
    TargetDate       time.Time `bson:"target_date" json:"target_date"`
    Progress         int       `bson:"progress" json:"progress"`
    Resources        []string  `bson:"resources" json:"resources"`
}

type StretchAssignment struct {
    ID              string    `bson:"id" json:"id"`
    Title           string    `bson:"title" json:"title"`
    Description     string    `bson:"description" json:"description"`
    SkillsToGain    []string  `bson:"skills_to_gain" json:"skills_to_gain"`
    Duration        string    `bson:"duration" json:"duration"`
    Complexity      string    `bson:"complexity" json:"complexity"`
    ExpectedOutcome string    `bson:"expected_outcome" json:"expected_outcome"`
    Status          string    `bson:"status" json:"status"`
    StartDate       time.Time `bson:"start_date" json:"start_date"`
    EndDate         time.Time `bson:"end_date" json:"end_date"`
}
```

**Service Implementation dengan ML Integration**:
```go
// services/career_service.go
type CareerService struct {
    db        *bun.DB
    neo4j     neo4j.Driver
    mongoClient *mongo.Client
    redis     *redis.Client
    mlService *MLCareerService
}

func (s *CareerService) AnalyzeSkillGaps(ctx context.Context, employeeID, targetPositionID string) (*SkillGapAnalysis, error) {
    // Get employee current skills
    var employee Employee
    err := s.db.NewSelect().
        Model(&employee).
        Where("id = ?", employeeID).
        Scan(ctx)
    if err != nil {
        return nil, err
    }
    
    // Get target position requirements
    var targetPosition Position
    err = s.db.NewSelect().
        Model(&targetPosition).
        Where("id = ?", targetPositionID).
        Scan(ctx)
    if err != nil {
        return nil, err
    }
    
    // Get employee skills from MongoDB
    skillsCollection := s.mongoClient.Database("talent_db").Collection("skills_profiles")
    var skillsProfile SkillsProfile
    err = skillsCollection.FindOne(ctx, bson.M{"employee_id": employeeID}).Decode(&skillsProfile)
    if err != nil {
        return nil, err
    }
    
    // Analyze skill gaps using ML service
    gapAnalysis, err := s.mlService.AnalyzeSkillGaps(ctx, &SkillGapRequest{
        CurrentSkills:     skillsProfile.Skills,
        RequiredSkills:    targetPosition.Requirements,
        TargetPositionID:  targetPositionID,
        EmployeeID:        employeeID,
    })
    
    if err != nil {
        return nil, err
    }
    
    // Cache results
    cacheKey := fmt.Sprintf("skill_gaps:%s:%s", employeeID, targetPositionID)
    gapJSON, _ := json.Marshal(gapAnalysis)
    s.redis.Set(ctx, cacheKey, gapJSON, 24*time.Hour)
    
    return gapAnalysis, nil
}

func (s *CareerService) GenerateCareerRecommendations(ctx context.Context, employeeID string) (*CareerRecommendations, error) {
    // Check cache first
    cacheKey := fmt.Sprintf("career_recommendations:%s", employeeID)
    cached, err := s.redis.Get(ctx, cacheKey).Result()
    if err == nil {
        var recommendations CareerRecommendations
        json.Unmarshal([]byte(cached), &recommendations)
        return &recommendations, nil
    }
    
    // Get employee profile and history
    var employee Employee
    err = s.db.NewSelect().
        Model(&employee).
        Relation("Position").
        Relation("Department").
        Where("e.id = ?", employeeID).
        Scan(ctx)
    if err != nil {
        return nil, err
    }
    
    // Query Neo4j for career path patterns
    session := s.neo4j.NewSession(neo4j.SessionConfig{})
    defer session.Close()
    
    query := `
        MATCH (current:Position {id: $positionId})-[:LEADS_TO*1..3]->(target:Position)
        WHERE target.department_id = $departmentId OR target.department_id IS NULL
        RETURN target, LENGTH(path) as hops
        ORDER BY hops ASC, target.popularity DESC
        LIMIT 10
    `
    
    result, err := session.ReadTransaction(func(tx neo4j.Transaction) (interface{}, error) {
        result, err := tx.Run(query, map[string]interface{}{
            "positionId":   *employee.PositionID,
            "departmentId": *employee.DepartmentID,
        })
        if err != nil {
            return nil, err
        }
        
        var recommendations []CareerRecommendation
        for result.Next() {
            record := result.Record()
            targetNode := record.GetByIndex(0).(neo4j.Node)
            hops := record.GetByIndex(1).(int64)
            
            recommendation := CareerRecommendation{
                PositionID:   targetNode.Props["id"].(string),
                PositionName: targetNode.Props["name"].(string),
                Difficulty:   calculateDifficulty(hops),
                MatchScore:   calculateMatchScore(employee, targetNode.Props),
            }
            recommendations = append(recommendations, recommendation)
        }
        
        return recommendations, nil
    })
    
    if err != nil {
        return nil, err
    }
    
    recommendations := &CareerRecommendations{
        EmployeeID:      employeeID,
        Recommendations: result.([]CareerRecommendation),
        GeneratedAt:     time.Now(),
    }
    
    // Cache for 12 hours
    recJSON, _ := json.Marshal(recommendations)
    s.redis.Set(ctx, cacheKey, recJSON, 12*time.Hour)
    
    return recommendations, nil
}

func (s *CareerService) FindMentorshipMatches(ctx context.Context, employeeID string) (*MentorshipMatches, error) {
    // Get employee details
    var employee Employee
    err := s.db.NewSelect().
        Model(&employee).
        Relation("Position").
        Relation("Department").
        Where("e.id = ?", employeeID).
        Scan(ctx)
    if err != nil {
        return nil, err
    }
    
    // Find potential mentors based on:
    // 1. Similar career paths but more senior
    // 2. Same department or related departments
    // 3. Skills overlap with employee's career goals
    
    var potentialMentors []Employee
    err = s.db.NewSelect().
        Model(&potentialMentors).
        Relation("Position").
        Relation("Department").
        Where("e.department_id = ? OR e.department_id IN (SELECT related_dept_id FROM department_relationships WHERE department_id = ?)", 
              *employee.DepartmentID, *employee.DepartmentID).
        Where("p.level > ?", employee.Position.Level).
        Where("e.id != ?", employeeID).
        Where("e.is_active = ?", true).
        Order("p.level ASC").
        Limit(20).
        Scan(ctx)
    
    if err != nil {
        return nil, err
    }
    
    // Score mentors using ML algorithm
    matches, err := s.mlService.ScoreMentorshipMatches(ctx, &MentorshipRequest{
        EmployeeID:        employeeID,
        PotentialMentors:  potentialMentors,
        CareerGoals:       employee.CareerGoals, // Assuming this field exists
    })
    
    return matches, err
}
```

**Third-party Integration**:
```go
// integrations/linkedin_learning.go
type LinkedInLearningIntegration struct {
    service *CareerService
    config  *IntegrationConfig
}

func (l *LinkedInLearningIntegration) SyncLearningPaths(ctx context.Context) error {
    // LinkedIn Learning API integration
    client := linkedinlearning.NewClient(l.config.LinkedInLearning.APIKey)
    
    learningPaths, err := client.GetLearningPaths(ctx)
    if err != nil {
        return err
    }
    
    for _, path := range learningPaths {
        // Create or update learning path in our system
        careerPath := &CareerPath{
            Name:        path.Title,
            Description: &path.Description,
            // Map LinkedIn path to our career path structure
        }
        
        err = l.service.CreateOrUpdateCareerPath(ctx, careerPath)
        if err != nil {
            log.Error().Err(err).Msg("Failed to sync learning path from LinkedIn")
        }
    }
    
    return nil
}

// integrations/coursera.go
type CourseraIntegration struct {
    service *CareerService
    config  *IntegrationConfig
}

func (c *CourseraIntegration) SyncSkillDevelopmentCourses(ctx context.Context) error {
    // Coursera for Business API integration
    client := coursera.NewClient(c.config.Coursera.APIKey)
    
    courses, err := client.GetCoursesBySkills(ctx, c.config.Coursera.RelevantSkills)
    if err != nil {
        return err
    }
    
    // Update learning recommendations in MongoDB
    for _, course := range courses {
        // Map course to skill development recommendations
        skillDev := SkillDevelopmentItem{
            SkillName:         course.PrimarySkill,
            DevelopmentMethod: "ONLINE_COURSE",
            Resources:         []string{course.URL},
            // Additional mapping logic
        }
        
        // Update relevant development plans
        err = c.updateDevelopmentPlans(ctx, skillDev)
        if err != nil {
            log.Error().Err(err).Msg("Failed to update development plans with Coursera course")
        }
    }
    
    return nil
}
```

**Estimated Effort**: 130 hours (16.25 days)

### **7. Learning Management Service**
```sql
-- Career paths and progressions
CREATE TABLE career_paths (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  organization_id UUID REFERENCES organizations(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE career_path_steps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  career_path_id UUID REFERENCES career_paths(id) ON DELETE CASCADE,
  position_id UUID REFERENCES positions(id),
  step_order INTEGER NOT NULL,
  minimum_experience_months INTEGER,
  required_skills JSONB DEFAULT '[]',
  recommended_training JSONB DEFAULT '[]',
  estimated_duration_months INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Individual career plans
CREATE TABLE career_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  career_path_id UUID REFERENCES career_paths(id),
  current_step_id UUID REFERENCES career_path_steps(id),
  target_position_id UUID REFERENCES positions(id),
  target_achievement_date DATE,
  status VARCHAR(20) DEFAULT 'active', -- active, completed, paused
  progress_percentage INTEGER DEFAULT 0,
  mentor_id UUID REFERENCES employees(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Skill development tracking
CREATE TABLE skill_development_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id),
  current_level INTEGER CHECK (current_level BETWEEN 1 AND 5),
  target_level INTEGER CHECK (target_level BETWEEN 1 AND 5),
  target_date DATE,
  learning_resources JSONB DEFAULT '[]',
  progress_notes TEXT,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Estimated Effort**: 130 hours (16.25 days)

### **7. Learning Management Service**
**Responsibility**: Training programs, courses, certifications, learning analytics

**Tech Stack**:
- **Runtime**: Go 1.21+ (Golang)
- **Framework**: Fiber v2 + Video Streaming Support
- **Database**: PostgreSQL (courses), MongoDB (content)
- **ORM**: Bun SQL + MongoDB Driver
- **File Storage**: MinIO (course materials, videos)
- **Video Streaming**: HLS/DASH streaming
- **Cache**: Redis (course progress, analytics)
- **Third-party Integration**: Udemy Business, LinkedIn Learning, Pluralsight, Coursera

**API Endpoints**:
```go
// Package: learning-service
// Framework: Fiber v2

type LearningRoutes struct {
    app         *fiber.App
    db          *bun.DB
    mongoClient *mongo.Client
    redis       *redis.Client
    minio       *minio.Client
}

// Course Management
GET    /courses                     // List courses with filters
GET    /courses/{id}                // Get course details with modules
POST   /courses                     // Create new course
PUT    /courses/{id}                // Update course
DELETE /courses/{id}                // Delete course
POST   /courses/{id}/publish        // Publish course

// Enrollment & Progress
GET    /enrollments                 // List user enrollments
POST   /enrollments                 // Enroll in course
DELETE /enrollments/{id}            // Unenroll from course
GET    /enrollments/{id}/progress   // Get enrollment progress
POST   /enrollments/{id}/progress   // Update progress

// Learning Paths
GET    /learning-paths              // List learning paths
POST   /learning-paths              // Create learning path
GET    /learning-paths/{id}         // Get learning path details
POST   /employees/{id}/assign-path  // Assign learning path to employee

// Certifications
GET    /certifications              // List certifications
POST   /certifications              // Create certification
GET    /certifications/{id}         // Get certification details
POST   /certifications/award        // Award certification
GET    /employees/{id}/certifications // Get employee certifications

// Learning Analytics
GET    /analytics/learning-overview // Learning dashboard
GET    /analytics/course-completion // Course completion analytics
GET    /analytics/skill-progress    // Skill development progress
GET    /analytics/engagement        // Learning engagement metrics

// Content Management
POST   /courses/{id}/upload-content // Upload course materials
GET    /courses/{id}/stream/{moduleId} // Stream video content
POST   /courses/{id}/modules        // Add course module
PUT    /modules/{id}                // Update module

// Third-party Integrations
POST   /sync/udemy-business         // Sync from Udemy Business
POST   /sync/linkedin-learning      // Sync from LinkedIn Learning
POST   /sync/pluralsight           // Sync from Pluralsight
```

**Bun ORM Models untuk Learning**:
```go
// models/course.go
type Course struct {
    bun.BaseModel `bun:"table:courses,alias:c"`

    ID                  string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    Title               string    `bun:"title,notnull" json:"title" validate:"required"`
    Description         *string   `bun:"description" json:"description"`
    ShortDescription    *string   `bun:"short_description" json:"short_description"`
    
    // Course Metadata
    Category            string    `bun:"category,notnull" json:"category" validate:"required"`
    SubCategory         *string   `bun:"sub_category" json:"sub_category"`
    DifficultyLevel     string    `bun:"difficulty_level,default:'BEGINNER'" json:"difficulty_level"` // BEGINNER, INTERMEDIATE, ADVANCED, EXPERT
    Language            string    `bun:"language,default:'en'" json:"language"`
    
    // Content & Structure
    DurationHours       *int      `bun:"duration_hours" json:"duration_hours"`
    DurationMinutes     *int      `bun:"duration_minutes" json:"duration_minutes"`
    ModuleCount         int       `bun:"module_count,default:0" json:"module_count"`
    LessonCount         int       `bun:"lesson_count,default:0" json:"lesson_count"`
    
    // Instructor & Authoring
    InstructorID        *string   `bun:"instructor_id" json:"instructor_id"`
    AuthorID            string    `bun:"author_id,notnull" json:"author_id"`
    CoInstructors       []string  `bun:"co_instructors,type:jsonb,default:'[]'" json:"co_instructors"`
    
    // Learning Objectives & Prerequisites
    LearningObjectives  []string  `bun:"learning_objectives,type:jsonb,default:'[]'" json:"learning_objectives"`
    Prerequisites       []string  `bun:"prerequisites,type:jsonb,default:'[]'" json:"prerequisites"`
    TargetAudience      []string  `bun:"target_audience,type:jsonb,default:'[]'" json:"target_audience"`
    Skills              []string  `bun:"skills,type:jsonb,default:'[]'" json:"skills"`
    
    // Business Rules
    MaxParticipants     *int      `bun:"max_participants" json:"max_participants"`
    Cost                *float64  `bun:"cost,type:decimal(10,2),default:0" json:"cost"`
    Currency            string    `bun:"currency,default:'IDR'" json:"currency"`
    IsMandatory         bool      `bun:"is_mandatory,default:false" json:"is_mandatory"`
    RequiresApproval    bool      `bun:"requires_approval,default:false" json:"requires_approval"`
    
    // Content URLs & Storage
    ThumbnailURL        *string   `bun:"thumbnail_url" json:"thumbnail_url"`
    TrailerVideoURL     *string   `bun:"trailer_video_url" json:"trailer_video_url"`
    
    // Status & Publishing
    Status              string    `bun:"status,default:'DRAFT'" json:"status"` // DRAFT, REVIEW, PUBLISHED, ARCHIVED
    IsActive            bool      `bun:"is_active,default:true" json:"is_active"`
    PublishedAt         *time.Time `bun:"published_at" json:"published_at"`
    
    // Ratings & Reviews
    AverageRating       *float64  `bun:"average_rating,type:decimal(3,2)" json:"average_rating"`
    TotalRatings        int       `bun:"total_ratings,default:0" json:"total_ratings"`
    TotalEnrollments    int       `bun:"total_enrollments,default:0" json:"total_enrollments"`
    CompletionRate      *float64  `bun:"completion_rate,type:decimal(5,2)" json:"completion_rate"`
    
    CreatedAt           time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt           time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Instructor    *Employee `bun:"rel:belongs-to,join:instructor_id=id"`
    Author        *Employee `bun:"rel:belongs-to,join:author_id=id"`
    Modules       []*CourseModule `bun:"rel:has-many,join:id=course_id"`
    Enrollments   []*Enrollment `bun:"rel:has-many,join:id=course_id"`
    
    // MongoDB reference for detailed content
    ContentID     *string `bun:"content_id" json:"content_id"`
}

// models/course_module.go
type CourseModule struct {
    bun.BaseModel `bun:"table:course_modules,alias:cm"`

    ID              string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    CourseID        string    `bun:"course_id,notnull" json:"course_id"`
    Title           string    `bun:"title,notnull" json:"title" validate:"required"`
    Description     *string   `bun:"description" json:"description"`
    
    // Module Structure
    ModuleOrder     int       `bun:"module_order,notnull" json:"module_order"`
    DurationMinutes *int      `bun:"duration_minutes" json:"duration_minutes"`
    LessonCount     int       `bun:"lesson_count,default:0" json:"lesson_count"`
    
    // Content Type & Access
    ModuleType      string    `bun:"module_type,default:'VIDEO'" json:"module_type"` // VIDEO, TEXT, QUIZ, ASSIGNMENT, LIVE_SESSION
    IsOptional      bool      `bun:"is_optional,default:false" json:"is_optional"`
    IsLocked        bool      `bun:"is_locked,default:false" json:"is_locked"`
    UnlockCondition *string   `bun:"unlock_condition" json:"unlock_condition"`
    
    // Learning Objectives
    Objectives      []string  `bun:"objectives,type:jsonb,default:'[]'" json:"objectives"`
    
    CreatedAt       time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt       time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Course   *Course `bun:"rel:belongs-to,join:course_id=id"`
    Lessons  []*Lesson `bun:"rel:has-many,join:id=module_id"`
    
    // MongoDB reference for detailed content
    ContentID *string `bun:"content_id" json:"content_id"`
}

// models/enrollment.go
type Enrollment struct {
    bun.BaseModel `bun:"table:enrollments,alias:e"`

    ID              string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    EmployeeID      string    `bun:"employee_id,notnull" json:"employee_id"`
    CourseID        string    `bun:"course_id,notnull" json:"course_id"`
    
    // Enrollment Details
    EnrollmentDate  time.Time `bun:"enrollment_date,default:now()" json:"enrollment_date"`
    StartDate       *time.Time `bun:"start_date" json:"start_date"`
    CompletionDate  *time.Time `bun:"completion_date" json:"completion_date"`
    DueDate         *time.Time `bun:"due_date" json:"due_date"`
    
    // Progress Tracking
    Status          string    `bun:"status,default:'ENROLLED'" json:"status"` // ENROLLED, IN_PROGRESS, COMPLETED, DROPPED, EXPIRED
    ProgressPercent int       `bun:"progress_percent,default:0" json:"progress_percent"`
    CompletedModules int      `bun:"completed_modules,default:0" json:"completed_modules"`
    TotalModules    int       `bun:"total_modules,default:0" json:"total_modules"`
    
    // Time Tracking
    TimeSpentMinutes int      `bun:"time_spent_minutes,default:0" json:"time_spent_minutes"`
    LastAccessedAt   *time.Time `bun:"last_accessed_at" json:"last_accessed_at"`
    
    // Assessment & Certification
    FinalScore      *float64  `bun:"final_score,type:decimal(5,2)" json:"final_score"`
    PassingScore    *float64  `bun:"passing_score,type:decimal(5,2)" json:"passing_score"`
    IsPassed        bool      `bun:"is_passed,default:false" json:"is_passed"`
    CertificateURL  *string   `bun:"certificate_url" json:"certificate_url"`
    
    // Feedback
    Rating          *int      `bun:"rating" json:"rating"` // 1-5 scale
    ReviewComment   *string   `bun:"review_comment" json:"review_comment"`
    ReviewedAt      *time.Time `bun:"reviewed_at" json:"reviewed_at"`
    
    CreatedAt       time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt       time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Employee *Employee `bun:"rel:belongs-to,join:employee_id=id"`
    Course   *Course   `bun:"rel:belongs-to,join:course_id=id"`
    
    // MongoDB reference for detailed progress
    ProgressID *string `bun:"progress_id" json:"progress_id"`
}

// models/certification.go
type Certification struct {
    bun.BaseModel `bun:"table:certifications,alias:cert"`

    ID                 string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    Name               string    `bun:"name,notnull" json:"name" validate:"required"`
    Description        *string   `bun:"description" json:"description"`
    
    // Certification Details
    IssuingOrganization string   `bun:"issuing_organization,notnull" json:"issuing_organization"`
    CertificationType   string   `bun:"certification_type,default:'INTERNAL'" json:"certification_type"` // INTERNAL, EXTERNAL, PROFESSIONAL
    Category            string   `bun:"category,notnull" json:"category"`
    
    // Requirements
    RequiredCourses     []string `bun:"required_courses,type:jsonb,default:'[]'" json:"required_courses"`
    MinimumScore        *float64 `bun:"minimum_score,type:decimal(5,2)" json:"minimum_score"`
    ExpiryPeriodMonths  *int     `bun:"expiry_period_months" json:"expiry_period_months"`
    
    // Certification Badge/Visual
    BadgeImageURL       *string  `bun:"badge_image_url" json:"badge_image_url"`
    CertificateTemplate *string  `bun:"certificate_template" json:"certificate_template"`
    
    // Status
    IsActive            bool     `bun:"is_active,default:true" json:"is_active"`
    
    CreatedAt           time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt           time.Time `bun:"updated_at,default:now()" json:"updated_at"`
    
    // Relations
    IssuedCertificates []*IssuedCertificate `bun:"rel:has-many,join:id=certification_id"`
}
```

**Service Implementation dengan Video Streaming**:
```go
// services/learning_service.go
type LearningService struct {
    db          *bun.DB
    mongoClient *mongo.Client
    redis       *redis.Client
    minio       *minio.Client
}

func (s *LearningService) EnrollInCourse(ctx context.Context, employeeID, courseID string) (*Enrollment, error) {
    // Check if already enrolled
    var existingEnrollment Enrollment
    err := s.db.NewSelect().
        Model(&existingEnrollment).
        Where("employee_id = ? AND course_id = ?", employeeID, courseID).
        Scan(ctx)
    
    if err == nil {
        return nil, errors.New("already enrolled in this course")
    }
    
    // Get course details
    var course Course
    err = s.db.NewSelect().
        Model(&course).
        Relation("Modules").
        Where("id = ?", courseID).
        Scan(ctx)
    
    if err != nil {
        return nil, err
    }
    
    // Create enrollment
    enrollment := &Enrollment{
        EmployeeID:    employeeID,
        CourseID:      courseID,
        TotalModules:  len(course.Modules),
        Status:        "ENROLLED",
    }
    
    // Set due date if course has specific timeline
    if course.DurationHours != nil {
        dueDate := time.Now().AddDate(0, 0, *course.DurationHours/8) // Assuming 8 hours per day
        enrollment.DueDate = &dueDate
    }
    
    _, err = s.db.NewInsert().Model(enrollment).Exec(ctx)
    if err != nil {
        return nil, err
    }
    
    // Initialize progress tracking in MongoDB
    progressCollection := s.mongoClient.Database("learning_db").Collection("learning_progress")
    progressDoc := bson.M{
        "enrollment_id": enrollment.ID,
        "employee_id":   employeeID,
        "course_id":     courseID,
        "module_progress": []bson.M{},
        "quiz_scores":   []bson.M{},
        "assignments":   []bson.M{},
        "created_at":    time.Now(),
    }
    
    result, err := progressCollection.InsertOne(ctx, progressDoc)
    if err != nil {
        return nil, err
    }
    
    progressID := result.InsertedID.(primitive.ObjectID).Hex()
    enrollment.ProgressID = &progressID
    
    // Update enrollment with progress ID
    _, err = s.db.NewUpdate().
        Model(enrollment).
        Where("id = ?", enrollment.ID).
        Exec(ctx)
    
    // Update course enrollment count
    _, err = s.db.NewUpdate().
        Model(&course).
        Set("total_enrollments = total_enrollments + 1").
        Where("id = ?", courseID).
        Exec(ctx)
    
    return enrollment, nil
}

func (s *LearningService) UpdateLearningProgress(ctx context.Context, enrollmentID string, moduleID string, progressData *ModuleProgress) error {
    // Get enrollment
    var enrollment Enrollment
    err := s.db.NewSelect().
        Model(&enrollment).
        Where("id = ?", enrollmentID).
        Scan(ctx)
    
    if err != nil {
        return err
    }
    
    // Update progress in MongoDB
    progressCollection := s.mongoClient.Database("learning_db").Collection("learning_progress")
    
    filter := bson.M{"enrollment_id": enrollmentID}
    update := bson.M{
        "$push": bson.M{
            "module_progress": bson.M{
                "module_id":         moduleID,
                "completion_percent": progressData.CompletionPercent,
                "time_spent_minutes": progressData.TimeSpentMinutes,
                "completed_at":      time.Now(),
                "last_position":     progressData.LastPosition,
            },
        },
        "$set": bson.M{
            "updated_at": time.Now(),
        },
    }
    
    _, err = progressCollection.UpdateOne(ctx, filter, update)
    if err != nil {
        return err
    }
    
    // Calculate overall progress
    overallProgress := s.calculateOverallProgress(ctx, enrollmentID)
    
    // Update enrollment progress
    _, err = s.db.NewUpdate().
        Model(&enrollment).
        Set("progress_percent = ?", overallProgress).
        Set("last_accessed_at = ?", time.Now()).
        Where("id = ?", enrollmentID).
        Exec(ctx)
    
    // Check if course is completed
    if overallProgress >= 100 {
        err = s.completeCourse(ctx, &enrollment)
        if err != nil {
            return err
        }
    }
    
    return nil
}

func (s *LearningService) StreamVideoContent(ctx context.Context, courseID, moduleID string, employeeID string) (*VideoStreamResponse, error) {
    // Verify enrollment and access
    var enrollment Enrollment
    err := s.db.NewSelect().
        Model(&enrollment).
        Where("employee_id = ? AND course_id = ?", employeeID, courseID).
        Where("status IN (?)", bun.In([]string{"ENROLLED", "IN_PROGRESS"})).
        Scan(ctx)
    
    if err != nil {
        return nil, errors.New("not enrolled or unauthorized access")
    }
    
    // Get module content from MongoDB
    contentCollection := s.mongoClient.Database("learning_db").Collection("course_content")
    var moduleContent bson.M
    err = contentCollection.FindOne(ctx, bson.M{
        "course_id": courseID,
        "module_id": moduleID,
        "type":      "video",
    }).Decode(&moduleContent)
    
    if err != nil {
        return nil, err
    }
    
    // Generate presigned URL for video streaming
    videoPath := moduleContent["file_path"].(string)
    presignedURL, err := s.minio.PresignedGetObject(ctx, "course-videos", videoPath, 24*time.Hour, nil)
    if err != nil {
        return nil, err
    }
    
    // Generate HLS playlist if available
    hlsPlaylist := fmt.Sprintf("%s/playlist.m3u8", strings.TrimSuffix(videoPath, ".mp4"))
    hlsURL, _ := s.minio.PresignedGetObject(ctx, "course-videos", hlsPlaylist, 24*time.Hour, nil)
    
    response := &VideoStreamResponse{
        VideoURL:    presignedURL.String(),
        HLSPlaylistURL: hlsURL.String(),
        Duration:    moduleContent["duration_seconds"].(int),
        Quality:     moduleContent["quality"].(string),
        Subtitles:   moduleContent["subtitles"].([]interface{}),
    }
    
    return response, nil
}
```

**Third-party Integration**:
```go
// integrations/udemy_business.go
type UdemyBusinessIntegration struct {
    service *LearningService
    config  *IntegrationConfig
}

func (u *UdemyBusinessIntegration) SyncCourses(ctx context.Context) error {
    // Udemy Business API integration
    client := udemy.NewBusinessClient(u.config.UdemyBusiness.APIKey)
    
    courses, err := client.GetOrganizationCourses(ctx)
    if err != nil {
        return err
    }
    
    for _, udemyCourse := range courses {
        course := &Course{
            Title:            udemyCourse.Title,
            Description:      &udemyCourse.Description,
            Category:         udemyCourse.Category,
            DifficultyLevel:  mapUdemyDifficulty(udemyCourse.Level),
            DurationHours:    &udemyCourse.ContentLengthVideo,
            ThumbnailURL:     &udemyCourse.Image,
            LearningObjectives: udemyCourse.Objectives,
            // External course marker
            Status:          "PUBLISHED",
            IsActive:        true,
        }
        
        err = u.service.CreateOrUpdateCourse(ctx, course)
        if err != nil {
            log.Error().Err(err).Msg("Failed to sync course from Udemy Business")
        }
    }
    
    return nil
}
```

**Estimated Effort**: 120 hours (15 days)

### **8. Analytics & Reporting Service**

-- Course enrollments
CREATE TABLE course_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  progress_percentage INTEGER DEFAULT 0,
  final_score INTEGER,
  status VARCHAR(20) DEFAULT 'enrolled', -- enrolled, in_progress, completed, dropped
  feedback_rating INTEGER CHECK (feedback_rating BETWEEN 1 AND 5),
  feedback_comments TEXT,
  UNIQUE(course_id, employee_id)
);

-- Certifications
CREATE TABLE certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id),
  certification_name VARCHAR(255) NOT NULL,
  issuing_organization VARCHAR(255),
  issue_date DATE NOT NULL,
  expiry_date DATE,
  certificate_url TEXT,
  verification_code VARCHAR(100),
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Estimated Effort**: 120 hours (15 days)

### **8. Analytics & Reporting Service**
**Responsibility**: Business intelligence, reports, dashboards, metrics

**Tech Stack**:
- **Runtime**: Go 1.21+ (Golang)
- **Framework**: Fiber v2 + Custom Analytics Middleware
- **Database**: ClickHouse (analytics), PostgreSQL (metadata)
- **ORM**: ClickHouse Driver + Bun SQL
- **Visualization**: Chart.js integration + JSON data
- **ML/AI**: Go-based analytics + Python microservice integration
- **Cache**: Redis (dashboard data, report cache)
- **Export**: Excel/PDF generation (Go libraries)

**API Endpoints**:
```go
// Package: analytics-service
// Framework: Fiber v2

type AnalyticsRoutes struct {
    app        *fiber.App
    clickhouse *clickhouse.Client
    db         *bun.DB
    redis      *redis.Client
}

// Dashboard & Overview
GET    /analytics/dashboard         // Main dashboard metrics
GET    /analytics/overview/{period} // Overview for specific period
GET    /analytics/kpis             // Key Performance Indicators
GET    /analytics/trends           // Trend analysis

// Employee Analytics
GET    /analytics/employees         // Employee analytics overview
GET    /analytics/employees/{id}    // Individual employee analytics
GET    /analytics/headcount        // Headcount analytics
GET    /analytics/turnover         // Turnover analytics
GET    /analytics/demographics     // Employee demographics

// Performance Analytics
GET    /analytics/performance       // Performance analytics
GET    /analytics/performance/trends // Performance trends
GET    /analytics/goals            // Goal analytics
GET    /analytics/reviews          // Review analytics

// Learning & Development Analytics
GET    /analytics/learning         // Learning analytics
GET    /analytics/skills           // Skills analytics
GET    /analytics/certifications   // Certification analytics
GET    /analytics/training-roi     // Training ROI analytics

// Custom Reports
POST   /reports/generate           // Generate custom report
GET    /reports                    // List saved reports
GET    /reports/{id}               // Get report details
PUT    /reports/{id}               // Update report
DELETE /reports/{id}               // Delete report
POST   /reports/schedule           // Schedule recurring report
GET    /reports/export/{id}/{format} // Export report (Excel/PDF/CSV)

// Real-time Analytics
GET    /analytics/realtime/active-users // Active users
GET    /analytics/realtime/system-health // System health metrics
GET    /ws/analytics              // WebSocket for real-time updates
```

**ClickHouse Schema & Go Models**:
```go
// models/analytics.go
type EmployeeMetric struct {
    Date               time.Time `ch:"date"`
    EmployeeID         string    `ch:"employee_id"`
    DepartmentID       string    `ch:"department_id"`
    OrganizationID     string    `ch:"organization_id"`
    PerformanceScore   float32   `ch:"performance_score"`
    EngagementScore    float32   `ch:"engagement_score"`
    SkillCount         int32     `ch:"skill_count"`
    TrainingHours      float32   `ch:"training_hours"`
    GoalsCompleted     int32     `ch:"goals_completed"`
    GoalsTotal         int32     `ch:"goals_total"`
    FeedbackCount      int32     `ch:"feedback_count"`
    FeedbackAverage    float32   `ch:"feedback_average"`
    LoginCount         int32     `ch:"login_count"`
    ActiveDaysCount    int32     `ch:"active_days_count"`
}

type DepartmentAnalytics struct {
    Date                 time.Time `ch:"date"`
    DepartmentID         string    `ch:"department_id"`
    EmployeeCount        int32     `ch:"employee_count"`
    AvgPerformanceScore  float32   `ch:"avg_performance_score"`
    AvgEngagementScore   float32   `ch:"avg_engagement_score"`
    TurnoverRate         float32   `ch:"turnover_rate"`
    PromotionRate        float32   `ch:"promotion_rate"`
    TrainingCompletionRate float32 `ch:"training_completion_rate"`
    AvgTenureDays        int32     `ch:"avg_tenure_days"`
    BudgetUtilization    float32   `ch:"budget_utilization"`
}

type PerformanceAnalytics struct {
    Date                 time.Time `ch:"date"`
    EmployeeID          string    `ch:"employee_id"`
    ReviewCycleID       string    `ch:"review_cycle_id"`
    OverallRating       float32   `ch:"overall_rating"`
    GoalCompletionRate  float32   `ch:"goal_completion_rate"`
    PeerFeedbackScore   float32   `ch:"peer_feedback_score"`
    ManagerRating       float32   `ch:"manager_rating"`
    SelfRating          float32   `ch:"self_rating"`
    ImprovementAreas    []string  `ch:"improvement_areas"`
    StrengthAreas       []string  `ch:"strength_areas"`
}
```

**Service Implementation**:
```go
// services/analytics_service.go
type AnalyticsService struct {
    clickhouse *clickhouse.Client
    db         *bun.DB
    redis      *redis.Client
}

func (s *AnalyticsService) GetDashboardMetrics(ctx context.Context, period string) (*DashboardMetrics, error) {
    // Check cache first
    cacheKey := fmt.Sprintf("dashboard_metrics:%s", period)
    cached, err := s.redis.Get(ctx, cacheKey).Result()
    if err == nil {
        var metrics DashboardMetrics
        json.Unmarshal([]byte(cached), &metrics)
        return &metrics, nil
    }
    
    // Query ClickHouse for dashboard metrics
    var metrics DashboardMetrics
    
    // Total employees
    err = s.clickhouse.QueryRow(ctx, `
        SELECT count(DISTINCT employee_id) 
        FROM employee_metrics 
        WHERE date >= today() - INTERVAL ? DAY
    `, getPeriodDays(period)).Scan(&metrics.TotalEmployees)
    
    if err != nil {
        return nil, err
    }
    
    // Average performance score
    err = s.clickhouse.QueryRow(ctx, `
        SELECT avg(performance_score)
        FROM employee_metrics 
        WHERE date >= today() - INTERVAL ? DAY
        AND performance_score > 0
    `, getPeriodDays(period)).Scan(&metrics.AvgPerformanceScore)
    
    if err != nil {
        return nil, err
    }
    
    // Engagement score
    err = s.clickhouse.QueryRow(ctx, `
        SELECT avg(engagement_score)
        FROM employee_metrics 
        WHERE date >= today() - INTERVAL ? DAY
        AND engagement_score > 0
    `, getPeriodDays(period)).Scan(&metrics.AvgEngagementScore)
    
    // Turnover rate calculation
    err = s.calculateTurnoverRate(ctx, period, &metrics)
    if err != nil {
        return nil, err
    }
    
    // Training completion rate
    err = s.calculateTrainingCompletionRate(ctx, period, &metrics)
    if err != nil {
        return nil, err
    }
    
    // Cache for 1 hour
    metricsJSON, _ := json.Marshal(metrics)
    s.redis.Set(ctx, cacheKey, metricsJSON, time.Hour)
    
    return &metrics, nil
}

func (s *AnalyticsService) GeneratePerformanceTrends(ctx context.Context, req *TrendRequest) (*TrendAnalysis, error) {
    query := `
        SELECT 
            toStartOfMonth(date) as month,
            avg(performance_score) as avg_performance,
            avg(goal_completion_rate) as avg_goal_completion,
            count(DISTINCT employee_id) as employee_count
        FROM performance_analytics 
        WHERE date >= ? AND date <= ?
    `
    
    if req.DepartmentID != "" {
        query += " AND department_id = ?"
    }
    
    query += " GROUP BY month ORDER BY month"
    
    var params []interface{}
    params = append(params, req.StartDate, req.EndDate)
    if req.DepartmentID != "" {
        params = append(params, req.DepartmentID)
    }
    
    rows, err := s.clickhouse.Query(ctx, query, params...)
    if err != nil {
        return nil, err
    }
    defer rows.Close()
    
    var trends TrendAnalysis
    for rows.Next() {
        var trendPoint TrendPoint
        err := rows.Scan(
            &trendPoint.Period,
            &trendPoint.AvgPerformance,
            &trendPoint.AvgGoalCompletion,
            &trendPoint.EmployeeCount,
        )
        if err != nil {
            return nil, err
        }
        trends.DataPoints = append(trends.DataPoints, trendPoint)
    }
    
    return &trends, nil
}

func (s *AnalyticsService) GenerateCustomReport(ctx context.Context, reportConfig *ReportConfig) (*Report, error) {
    // Build dynamic query based on report configuration
    query := s.buildCustomQuery(reportConfig)
    
    // Execute query
    rows, err := s.clickhouse.Query(ctx, query, reportConfig.Parameters...)
    if err != nil {
        return nil, err
    }
    defer rows.Close()
    
    // Parse results into report format
    report := &Report{
        ID:          uuid.New().String(),
        Name:        reportConfig.Name,
        Type:        reportConfig.Type,
        GeneratedAt: time.Now(),
        Columns:     reportConfig.Columns,
        Data:        [][]interface{}{},
    }
    
    for rows.Next() {
        row := make([]interface{}, len(reportConfig.Columns))
        err := rows.Scan(row...)
        if err != nil {
            return nil, err
        }
        report.Data = append(report.Data, row)
    }
    
    // Save report metadata to PostgreSQL
    _, err = s.db.NewInsert().Model(report).Exec(ctx)
    if err != nil {
        return nil, err
    }
    
    return report, nil
}
```

**Estimated Effort**: 140 hours (17.5 days)

### **9. Notification Service**
**Responsibility**: Email, SMS, push notifications, alerts

**Tech Stack**:
- **Runtime**: Go 1.21+ (Golang)
- **Framework**: Fiber v2 + Background Job Processing
- **Database**: PostgreSQL (notification logs), Redis (queues)
- **ORM**: Bun SQL
- **Message Queue**: Redis (pub/sub)
- **Email**: SMTP + HTML templates
- **SMS**: Twilio/AWS SNS integration
- **Push Notifications**: Firebase Cloud Messaging
- **Templates**: Go templates + Mustache

**API Endpoints**:
```go
// Package: notification-service
// Framework: Fiber v2

type NotificationRoutes struct {
    app           *fiber.App
    db            *bun.DB
    redis         *redis.Client
    emailService  *EmailService
    smsService    *SMSService
    pushService   *PushService
}

// Send Notifications
POST   /notifications/send          // Send single notification
POST   /notifications/bulk          // Send bulk notifications
POST   /notifications/broadcast     // Broadcast to groups

// Email Notifications
POST   /notifications/email         // Send email
POST   /notifications/email/template // Send templated email
GET    /notifications/email/preview/{templateId} // Preview email template

// SMS Notifications
POST   /notifications/sms           // Send SMS
POST   /notifications/sms/bulk      // Send bulk SMS

// Push Notifications
POST   /notifications/push          // Send push notification
POST   /notifications/push/topic    // Send to topic subscribers

// Templates Management
GET    /templates                   // List notification templates
POST   /templates                   // Create template
GET    /templates/{id}              // Get template details
PUT    /templates/{id}              // Update template
DELETE /templates/{id}              // Delete template

// Notification History & Status
GET    /notifications               // List notifications with filters
GET    /notifications/{id}          // Get notification details
GET    /notifications/{id}/status   // Get delivery status
POST   /notifications/{id}/retry    // Retry failed notification

// Subscription Management
GET    /subscriptions               // List subscriptions
POST   /subscriptions               // Create subscription
DELETE /subscriptions/{id}          // Unsubscribe
```

**Bun ORM Models**:
```go
// models/notification.go
type Notification struct {
    bun.BaseModel `bun:"table:notifications,alias:n"`

    ID           string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    Type         string    `bun:"type,notnull" json:"type"` // EMAIL, SMS, PUSH, IN_APP
    Priority     string    `bun:"priority,default:'MEDIUM'" json:"priority"` // LOW, MEDIUM, HIGH, URGENT
    
    // Recipients
    RecipientID   *string  `bun:"recipient_id" json:"recipient_id"`
    RecipientType string   `bun:"recipient_type,default:'EMPLOYEE'" json:"recipient_type"` // EMPLOYEE, DEPARTMENT, ORGANIZATION
    ToAddress     *string  `bun:"to_address" json:"to_address"`
    CCAddresses   []string `bun:"cc_addresses,type:jsonb,default:'[]'" json:"cc_addresses"`
    BCCAddresses  []string `bun:"bcc_addresses,type:jsonb,default:'[]'" json:"bcc_addresses"`
    
    // Content
    Subject      *string  `bun:"subject" json:"subject"`
    Body         string   `bun:"body,notnull" json:"body"`
    TemplateID   *string  `bun:"template_id" json:"template_id"`
    TemplateData map[string]interface{} `bun:"template_data,type:jsonb" json:"template_data"`
    
    // Delivery
    Status       string    `bun:"status,default:'PENDING'" json:"status"` // PENDING, SENT, DELIVERED, FAILED, RETRY
    DeliveryAttempts int   `bun:"delivery_attempts,default:0" json:"delivery_attempts"`
    MaxRetries   int       `bun:"max_retries,default:3" json:"max_retries"`
    LastError    *string   `bun:"last_error" json:"last_error"`
    
    // Timestamps
    ScheduledAt  *time.Time `bun:"scheduled_at" json:"scheduled_at"`
    SentAt       *time.Time `bun:"sent_at" json:"sent_at"`
    DeliveredAt  *time.Time `bun:"delivered_at" json:"delivered_at"`
    CreatedAt    time.Time  `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt    time.Time  `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Recipient *Employee `bun:"rel:belongs-to,join:recipient_id=id"`
    Template  *NotificationTemplate `bun:"rel:belongs-to,join:template_id=id"`
}

// models/notification_template.go
type NotificationTemplate struct {
    bun.BaseModel `bun:"table:notification_templates,alias:nt"`

    ID          string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    Name        string    `bun:"name,notnull" json:"name" validate:"required"`
    Type        string    `bun:"type,notnull" json:"type"` // EMAIL, SMS, PUSH
    Category    string    `bun:"category,notnull" json:"category"` // PERFORMANCE, LEARNING, GENERAL
    
    // Template Content
    Subject     *string   `bun:"subject" json:"subject"`
    BodyHTML    *string   `bun:"body_html" json:"body_html"`
    BodyText    string    `bun:"body_text,notnull" json:"body_text"`
    
    // Variables & Styling
    Variables   []string  `bun:"variables,type:jsonb,default:'[]'" json:"variables"`
    StyleCSS    *string   `bun:"style_css" json:"style_css"`
    
    // Metadata
    Description *string   `bun:"description" json:"description"`
    IsActive    bool      `bun:"is_active,default:true" json:"is_active"`
    Version     int       `bun:"version,default:1" json:"version"`
    
    CreatedBy   string    `bun:"created_by,notnull" json:"created_by"`
    CreatedAt   time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt   time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Creator *Employee `bun:"rel:belongs-to,join:created_by=id"`
}
```

**Service Implementation**:
```go
// services/notification_service.go
type NotificationService struct {
    db          *bun.DB
    redis       *redis.Client
    emailService *EmailService
    smsService  *SMSService
    pushService *PushService
}

func (s *NotificationService) SendNotification(ctx context.Context, notification *Notification) error {
    // Save notification to database
    _, err := s.db.NewInsert().Model(notification).Exec(ctx)
    if err != nil {
        return err
    }
    
    // Queue for processing
    notificationJSON, _ := json.Marshal(notification)
    err = s.redis.LPush(ctx, "notification_queue", notificationJSON).Err()
    if err != nil {
        return err
    }
    
    // Publish to real-time channel
    s.redis.Publish(ctx, "notifications", notificationJSON)
    
    return nil
}

func (s *NotificationService) ProcessNotificationQueue(ctx context.Context) {
    for {
        // Pop notification from queue
        result, err := s.redis.BRPop(ctx, 1*time.Second, "notification_queue").Result()
        if err != nil {
            continue
        }
        
        var notification Notification
        err = json.Unmarshal([]byte(result[1]), &notification)
        if err != nil {
            log.Error().Err(err).Msg("Failed to unmarshal notification")
            continue
        }
        
        // Process notification based on type
        err = s.processNotification(ctx, &notification)
        if err != nil {
            s.handleFailedNotification(ctx, &notification, err)
        }
    }
}

func (s *NotificationService) processNotification(ctx context.Context, notification *Notification) error {
    switch notification.Type {
    case "EMAIL":
        return s.emailService.Send(ctx, notification)
    case "SMS":
        return s.smsService.Send(ctx, notification)
    case "PUSH":
        return s.pushService.Send(ctx, notification)
    default:
        return errors.New("unsupported notification type")
    }
}
```

**Estimated Effort**: 80 hours (10 days)

### **10. File Management Service**
**Responsibility**: File upload, storage, document management

**Tech Stack**:
- **Runtime**: Go 1.21+ (Golang)
- **Framework**: Fiber v2 + Multipart Upload Support
- **Database**: PostgreSQL (metadata), MinIO (storage)
- **ORM**: Bun SQL
- **File Storage**: MinIO (S3-compatible)
- **Image Processing**: Go image libraries
- **Document Processing**: PDF/Office document handling
- **Virus Scanning**: ClamAV integration
- **CDN**: NGINX proxy caching

**API Endpoints**:
```go
// Package: file-service
// Framework: Fiber v2

type FileRoutes struct {
    app           *fiber.App
    db            *bun.DB
    minio         *minio.Client
    virusScanner  *VirusScanner
}

// File Upload & Management
POST   /files/upload            // Upload single file
POST   /files/upload/multiple   // Upload multiple files
POST   /files/upload/chunk      // Chunked upload for large files
GET    /files/{id}              // Get file details
DELETE /files/{id}              // Delete file
POST   /files/{id}/share        // Generate shareable link

// File Access & Download
GET    /files/{id}/download     // Download file
GET    /files/{id}/preview      // Preview file (images/documents)
GET    /files/{id}/thumbnail    // Get file thumbnail
GET    /files/{id}/stream       // Stream file content

// Document Management
POST   /documents               // Upload document
GET    /documents               // List documents with filters
GET    /documents/{id}          // Get document details
POST   /documents/{id}/convert  // Convert document format
GET    /documents/{id}/extract-text // Extract text from document

// Employee Files
GET    /employees/{id}/files    // Get employee files
POST   /employees/{id}/files    // Upload file for employee
GET    /employees/{id}/documents // Get employee documents
POST   /employees/{id}/profile-photo // Upload profile photo
```

**Bun ORM Models**:
```go
// models/file.go
type File struct {
    bun.BaseModel `bun:"table:files,alias:f"`

    ID           string    `bun:"id,pk,type:uuid,default:gen_random_uuid()" json:"id"`
    OriginalName string    `bun:"original_name,notnull" json:"original_name"`
    FileName     string    `bun:"file_name,notnull" json:"file_name"`
    FilePath     string    `bun:"file_path,notnull" json:"file_path"`
    
    // File Metadata
    FileSize     int64     `bun:"file_size" json:"file_size"`
    MimeType     string    `bun:"mime_type" json:"mime_type"`
    FileHash     string    `bun:"file_hash" json:"file_hash"`
    Extension    string    `bun:"extension" json:"extension"`
    
    // Storage Information
    StorageBucket string   `bun:"storage_bucket" json:"storage_bucket"`
    StorageKey    string   `bun:"storage_key" json:"storage_key"`
    CDNUrl        *string  `bun:"cdn_url" json:"cdn_url"`
    
    // Access Control
    OwnerID       string   `bun:"owner_id,notnull" json:"owner_id"`
    OwnerType     string   `bun:"owner_type,default:'EMPLOYEE'" json:"owner_type"`
    Visibility    string   `bun:"visibility,default:'PRIVATE'" json:"visibility"` // PRIVATE, PUBLIC, SHARED
    
    // File Processing
    IsProcessed   bool     `bun:"is_processed,default:false" json:"is_processed"`
    ThumbnailPath *string  `bun:"thumbnail_path" json:"thumbnail_path"`
    
    // Security
    VirusScanStatus string `bun:"virus_scan_status,default:'PENDING'" json:"virus_scan_status"` // PENDING, CLEAN, INFECTED
    VirusScanDate   *time.Time `bun:"virus_scan_date" json:"virus_scan_date"`
    
    CreatedAt     time.Time `bun:"created_at,default:now()" json:"created_at"`
    UpdatedAt     time.Time `bun:"updated_at,default:now()" json:"updated_at"`

    // Relations
    Owner *Employee `bun:"rel:belongs-to,join:owner_id=id"`
}
```

**Service Implementation**:
```go
// services/file_service.go
type FileService struct {
    db           *bun.DB
    minio        *minio.Client
    virusScanner *VirusScanner
}

func (s *FileService) UploadFile(ctx context.Context, fileHeader *multipart.FileHeader, ownerID string) (*File, error) {
    // Open uploaded file
    src, err := fileHeader.Open()
    if err != nil {
        return nil, err
    }
    defer src.Close()
    
    // Generate unique filename
    fileID := uuid.New().String()
    extension := filepath.Ext(fileHeader.Filename)
    fileName := fmt.Sprintf("%s%s", fileID, extension)
    
    // Calculate file hash
    fileContent, err := io.ReadAll(src)
    if err != nil {
        return nil, err
    }
    hash := sha256.Sum256(fileContent)
    fileHash := hex.EncodeToString(hash[:])
    
    // Virus scan
    scanResult, err := s.virusScanner.ScanBytes(fileContent)
    if err != nil {
        return nil, err
    }
    
    if scanResult.Infected {
        return nil, errors.New("file infected with virus")
    }
    
    // Upload to MinIO
    bucketName := "user-files"
    objectKey := fmt.Sprintf("%s/%s", ownerID, fileName)
    
    _, err = s.minio.PutObject(ctx, bucketName, objectKey, 
        bytes.NewReader(fileContent), int64(len(fileContent)), 
        minio.PutObjectOptions{ContentType: fileHeader.Header.Get("Content-Type")})
    
    if err != nil {
        return nil, err
    }
    
    // Create file record
    file := &File{
        OriginalName:    fileHeader.Filename,
        FileName:        fileName,
        FilePath:        objectKey,
        FileSize:        fileHeader.Size,
        MimeType:        fileHeader.Header.Get("Content-Type"),
        FileHash:        fileHash,
        Extension:       extension,
        StorageBucket:   bucketName,
        StorageKey:      objectKey,
        OwnerID:         ownerID,
        VirusScanStatus: "CLEAN",
        VirusScanDate:   &scanResult.ScanDate,
    }
    
    _, err = s.db.NewInsert().Model(file).Exec(ctx)
    if err != nil {
        return nil, err
    }
    
    // Generate thumbnail for images
    if strings.HasPrefix(file.MimeType, "image/") {
        go s.generateThumbnail(context.Background(), file)
    }
    
    return file, nil
}
```

**Estimated Effort**: 60 hours (7.5 days)

**Tech Stack**:
- **Runtime**: Node.js dengan TypeScript
- **Framework**: Express.js + Bull Queue
- **Database**: PostgreSQL + Redis (queue)
- **Email**: SendGrid + AWS SES
- **Push Notifications**: Firebase Cloud Messaging
- **SMS**: Twilio + local SMS provider

**API Endpoints**:
```typescript
POST   /notifications/send      // Send notification
GET    /notifications/{userId}  // Get user notifications
PUT    /notifications/{id}/read // Mark as read
DELETE /notifications/{id}      // Delete notification

POST   /templates               // Create notification template
GET    /templates               // List templates
PUT    /templates/{id}          // Update template

GET    /delivery-status/{id}    // Check delivery status
GET    /analytics               // Notification analytics
```

**Database Schema**:
```sql
-- Notification templates
CREATE TABLE notification_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) UNIQUE NOT NULL,
  type VARCHAR(50), -- email, sms, push, in_app
  subject_template TEXT,
  body_template TEXT NOT NULL,
  variables JSONB DEFAULT '[]',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications log
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_id UUID REFERENCES users(id),
  template_id UUID REFERENCES notification_templates(id),
  type VARCHAR(50), -- email, sms, push, in_app
  channel VARCHAR(100), -- email address, phone number, device token
  subject TEXT,
  content TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'pending', -- pending, sent, delivered, failed
  scheduled_at TIMESTAMP WITH TIME ZONE,
  sent_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  read_at TIMESTAMP WITH TIME ZONE,
  error_message TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Estimated Effort**: 80 hours (10 days)

### **10. File Management Service**
**Responsibility**: File upload, storage, processing, CDN

**Tech Stack**:
- **Runtime**: Node.js dengan TypeScript
- **Framework**: Express.js + Multer
- **Storage**: MinIO + AWS S3
- **CDN**: CloudFlare + AWS CloudFront
- **Image Processing**: Sharp + ImageMagick
- **Document Processing**: PDF.js + LibreOffice

**API Endpoints**:
```typescript
POST   /files/upload            // Upload file
GET    /files/{id}              // Get file details
DELETE /files/{id}              // Delete file
GET    /files/{id}/download     // Download file

POST   /files/process           // Process file (resize, convert)
GET    /files/presigned-url     // Get presigned upload URL
POST   /files/bulk-upload       // Bulk file upload

GET    /files/analytics         // Storage analytics
GET    /files/cleanup           // Cleanup orphaned files
```

**Database Schema**:
```sql
-- File metadata
CREATE TABLE files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  original_filename VARCHAR(255) NOT NULL,
  stored_filename VARCHAR(255) NOT NULL,
  file_path TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_hash VARCHAR(64), -- SHA-256 hash for deduplication
  uploaded_by UUID REFERENCES users(id),
  related_entity_type VARCHAR(100), -- employee, course, document
  related_entity_id UUID,
  is_public BOOLEAN DEFAULT false,
  cdn_url TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- File access log
CREATE TABLE file_access_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_id UUID REFERENCES files(id) ON DELETE CASCADE,
  accessed_by UUID REFERENCES users(id),
  access_type VARCHAR(20), -- view, download, edit
  ip_address INET,
  user_agent TEXT,
  accessed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Estimated Effort**: 60 hours (7.5 days)

---

## 🔗 **SERVICE COMMUNICATION PATTERNS**

### **Synchronous Communication (HTTP/gRPC)**
```typescript
// Example: User authentication flow
Frontend -> API Gateway -> Auth Service -> User Service -> Database
                       \-> Cache (Redis)

// Example: Employee profile update
Frontend -> API Gateway -> Employee Service -> User Service -> Database
                       \-> Notification Service (async)
```

### **Asynchronous Communication (Events)**
```typescript
// Event-driven pattern for performance review completion
Performance Service -> Event Bus -> [
  Analytics Service (update metrics),
  Notification Service (send alerts),
  Career Service (update development plans)
]
```

### **Data Flow Architecture**
```mermaid
graph TD
    A[Frontend SPA] --> B[API Gateway]
    B --> C[Auth Service]
    B --> D[User Service]
    B --> E[Employee Service]
    B --> F[Performance Service]
    
    C --> G[PostgreSQL - Auth]
    D --> H[PostgreSQL - Users]
    E --> I[PostgreSQL - Employees]
    F --> J[PostgreSQL - Performance]
    
    E --> K[MongoDB - Documents]
    F --> L[ClickHouse - Analytics]
    
    M[Redis] --> C
    M --> D
    M --> E
    
    N[Message Queue] --> O[Notification Service]
    N --> P[Analytics Service]
```

---

## 📊 **DATABASE DESIGN STRATEGY**

### **Database Distribution**
1. **PostgreSQL (Primary)**: Transactional data dengan ACID compliance
2. **MongoDB**: Document storage untuk flexible schemas
3. **ClickHouse**: Analytics dan time-series data
4. **Redis**: Caching, sessions, dan message queues
5. **Neo4j**: Graph data untuk organizational hierarchy dan career paths

### **Data Consistency Strategy**
1. **Strong Consistency**: Critical business data (employees, payroll)
2. **Eventual Consistency**: Analytics, reporting, caching
3. **Saga Pattern**: Complex transactions across services
4. **Event Sourcing**: Audit trails dan history tracking

### **Backup & Recovery**
1. **PostgreSQL**: Point-in-time recovery dengan WAL-E
2. **MongoDB**: Replica sets dengan automated backups
3. **Redis**: RDB snapshots + AOF untuk persistence
4. **Cross-region replication** untuk disaster recovery

---

## 🔒 **SECURITY ARCHITECTURE**

### **Authentication & Authorization**
```yaml
Security Layers:
  1. API Gateway: Rate limiting, IP whitelisting
  2. OAuth2/JWT: Token-based authentication
  3. RBAC: Role-based access control
  4. ABAC: Attribute-based access control (future)
  5. Zero Trust: Verify every request
```

### **Data Protection**
```yaml
Encryption:
  - Data at Rest: AES-256 encryption
  - Data in Transit: TLS 1.3
  - Database: Transparent Data Encryption (TDE)
  - Backups: Encrypted with separate keys
  
Privacy:
  - PII Anonymization: For analytics data
  - Data Retention: Automated cleanup policies
  - GDPR Compliance: Right to be forgotten
  - Audit Logging: All data access tracked
```

### **API Security**
```yaml
Protection Measures:
  - Input Validation: Comprehensive validation layers
  - SQL Injection: Parameterized queries, ORM usage
  - XSS Protection: Content Security Policy (CSP)
  - CSRF Protection: Token-based verification
  - Rate Limiting: Per-user dan per-endpoint limits
```

---

## 🚀 **DEPLOYMENT ARCHITECTURE**

### **Container Strategy**
```dockerfile
# Example Dockerfile for Node.js services
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:20-alpine AS runtime
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### **Kubernetes Deployment**
```yaml
# Example K8s deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: auth-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: auth-service
  template:
    metadata:
      labels:
        app: auth-service
    spec:
      containers:
      - name: auth-service
        image: talent-management/auth-service:latest
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-credentials
              key: url
```

### **CI/CD Pipeline**
```yaml
stages:
  - lint_and_test
  - build_images
  - security_scan
  - deploy_staging
  - integration_tests
  - deploy_production
  - health_check

# GitLab CI example
test:
  stage: lint_and_test
  script:
    - npm run lint
    - npm run test:unit
    - npm run test:integration
  coverage: '/Statements.*?(\d+(?:\.\d+)?)%/'

build:
  stage: build_images
  script:
    - docker build -t $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA .
    - docker push $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA
```

---

## 📈 **PERFORMANCE & SCALABILITY**

### **Performance Targets**
```yaml
Response Times:
  - API Endpoints: < 200ms (95th percentile)
  - Page Load: < 2 seconds (initial)
  - Search Queries: < 100ms
  - File Uploads: < 5 seconds (10MB)

Throughput:
  - Concurrent Users: 1000+
  - API Requests: 10,000 RPS
  - Database Connections: 500 per service
```

### **Caching Strategy**
```typescript
// Multi-level caching
Level 1: Browser Cache (static assets)
Level 2: CDN Cache (global distribution)
Level 3: API Gateway Cache (response caching)
Level 4: Application Cache (Redis)
Level 5: Database Cache (query result caching)
```

### **Auto-scaling Configuration**
```yaml
# Horizontal Pod Autoscaler
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: auth-service-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: auth-service
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

---

## 🔧 **MONITORING & OBSERVABILITY**

### **Monitoring Stack**
```yaml
Metrics: Prometheus + Grafana
Logging: ELK Stack (Elasticsearch, Logstash, Kibana)
Tracing: Jaeger + OpenTelemetry
Alerts: AlertManager + PagerDuty
Uptime: Pingdom + Status page
APM: New Relic + DataDog
```

### **Key Metrics**
```typescript
// Business Metrics
- User Adoption Rate
- Feature Usage
- Performance Review Completion Rate
- Employee Satisfaction Score

// Technical Metrics
- API Response Time (p50, p95, p99)
- Error Rate (4xx, 5xx)
- Database Query Performance
- Cache Hit Ratio
- CPU/Memory Utilization
- Disk I/O Performance

// Security Metrics
- Failed Authentication Attempts
- Suspicious Activity
- Data Access Patterns
- Security Vulnerability Scans
```

---

## 💰 **INFRASTRUCTURE COST ESTIMATION**
*Berdasarkan standar INKINDO 2025*

### **Cloud Infrastructure (Monthly)**
```yaml
Computing Resources:
  - EKS Cluster (3 nodes): $450 (~6,750,000 IDR)
  - Load Balancers: $150 (~2,250,000 IDR)
  - Container Registry: $75 (~1,125,000 IDR)

Databases:
  - RDS PostgreSQL (Multi-AZ): $600 (~9,000,000 IDR)
  - MongoDB Atlas: $300 (~4,500,000 IDR)
  - ClickHouse Cloud: $225 (~3,375,000 IDR)
  - Redis ElastiCache: $150 (~2,250,000 IDR)

Storage:
  - S3 Storage (1TB): $75 (~1,125,000 IDR)
  - EBS Volumes: $300 (~4,500,000 IDR)
  - Backup Storage: $150 (~2,250,000 IDR)

Networking:
  - CloudFront CDN: $150 (~2,250,000 IDR)
  - Data Transfer: $225 (~3,375,000 IDR)
  - VPN Gateway: $75 (~1,125,000 IDR)

Monitoring & Security:
  - CloudWatch: $150 (~2,250,000 IDR)
  - Security Tools: $300 (~4,500,000 IDR)
  - SSL Certificates: $75 (~1,125,000 IDR)
  - INKINDO Compliance Tools: $200 (~3,000,000 IDR)

Total Monthly Cost: ~$3,450 USD (~51,750,000 IDR)
Annual Cost: ~$41,400 USD (~621,000,000 IDR)

INKINDO 2025 Premium Factors:
- Enhanced security requirements: +20%
- Compliance monitoring: +15%
- Performance guarantees: +10%
```

### **Cost Optimization Strategies**
*Sesuai rekomendasi INKINDO 2025*
1. **Reserved Instances**: 35-45% cost savings untuk stable workloads
2. **Spot Instances**: Untuk non-critical batch processing (INKINDO approved)
3. **Auto-scaling**: Efficient resource utilization dengan INKINDO metrics
4. **Data Lifecycle**: Automated archiving dengan compliance requirements
5. **CDN Usage**: Reduce bandwidth costs sesuai standar INKINDO
6. **Performance Monitoring**: Real-time cost tracking dan optimization

### **INKINDO 2025 Compliance Requirements**
```yaml
Cost Standards:
  - Hourly rates aligned with INKINDO 2025 guidelines
  - Transparent pricing untuk semua services
  - Performance-based pricing models
  - Regular cost audits dan reviews

Quality Assurance:
  - INKINDO certified development processes
  - Quality gates pada setiap development phase
  - Automated testing dengan INKINDO standards
  - Code review compliance dengan industry best practices

Documentation:
  - Complete technical documentation
  - Cost breakdown transparency
  - Performance metrics reporting
  - Compliance audit trails

Professional Standards:
  - INKINDO certified team members
  - Continuous professional development
  - Industry best practices implementation
  - Knowledge transfer requirements
```

---

*Dokumen ini menyediakan blueprint teknis lengkap untuk implementasi Talent Management System dengan arsitektur microservices yang scalable, secure, dan maintainable, sepenuhnya sesuai dengan standar INKINDO 2025.*
