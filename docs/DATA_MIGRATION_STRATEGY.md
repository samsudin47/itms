# 🔄 Data Migration Strategy & Implementation Plan
## Rencana Migrasi dari Sistem Lama ke Talent Management System Baru

---

## 🎯 **MIGRATION OVERVIEW**

### **Migration Objectives**
1. **Zero Data Loss**: Memastikan 100% integritas data selama proses migrasi
2. **Minimal Downtime**: Target maksimal 4 jam downtime untuk cutover
3. **Business Continuity**: Operational continuity dengan fallback mechanisms
4. **Data Quality**: Improved data quality dan standardization
5. **Seamless User Experience**: Transparent migration untuk end users

### **Current System Analysis**
```yaml
Legacy System Characteristics:
  - Technology: Legacy HRIS (possibly SAP/Oracle/Custom)
  - Database: SQL Server/Oracle Database
  - Architecture: Monolithic application
  - Data Volume: ~100,000 employee records, 5 years history
  - Integration Points: Payroll, Attendance, Finance systems
  - File Storage: Network drives, shared folders
  - Backup System: Daily full backups
```

---

## 📊 **DATA MAPPING & TRANSFORMATION**

### **Source Data Analysis**
```sql
-- Legacy system tables (example structure)
LEGACY_EMPLOYEES (
  EMP_ID VARCHAR(10),
  FIRST_NAME VARCHAR(50),
  LAST_NAME VARCHAR(50),
  EMAIL VARCHAR(100),
  PHONE VARCHAR(20),
  DEPARTMENT_CODE VARCHAR(10),
  POSITION_CODE VARCHAR(10),
  HIRE_DATE DATE,
  SALARY DECIMAL(12,2),
  STATUS VARCHAR(1), -- A=Active, T=Terminated
  MANAGER_ID VARCHAR(10)
)

LEGACY_DEPARTMENTS (
  DEPT_CODE VARCHAR(10),
  DEPT_NAME VARCHAR(100),
  PARENT_DEPT VARCHAR(10),
  MANAGER_ID VARCHAR(10)
)

LEGACY_POSITIONS (
  POS_CODE VARCHAR(10),
  POS_TITLE VARCHAR(100),
  DEPT_CODE VARCHAR(10),
  GRADE_LEVEL VARCHAR(5)
)

LEGACY_PERFORMANCE (
  EMP_ID VARCHAR(10),
  REVIEW_YEAR INTEGER,
  OVERALL_RATING DECIMAL(3,2),
  GOALS_TEXT CLOB,
  COMMENTS_TEXT CLOB
)
```

### **Target Schema Mapping**
```typescript
// Data transformation mappings
const migrationMappings = {
  // User accounts transformation
  users: {
    source: 'LEGACY_EMPLOYEES',
    transformation: {
      id: 'gen_random_uuid()',
      email: 'LOWER(TRIM(EMAIL))',
      first_name: 'TRIM(FIRST_NAME)',
      last_name: 'TRIM(LAST_NAME)',
      is_active: 'CASE WHEN STATUS = "A" THEN TRUE ELSE FALSE END',
      created_at: 'HIRE_DATE',
      updated_at: 'CURRENT_TIMESTAMP'
    },
    validation: [
      'email IS NOT NULL AND email ~ "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$"',
      'first_name IS NOT NULL AND LENGTH(first_name) > 0',
      'last_name IS NOT NULL AND LENGTH(last_name) > 0'
    ]
  },

  // Employee records transformation
  employees: {
    source: 'LEGACY_EMPLOYEES',
    transformation: {
      id: 'gen_random_uuid()',
      user_id: 'LOOKUP_USER_ID(EMAIL)',
      employee_number: 'EMP_ID',
      hire_date: 'HIRE_DATE',
      employment_status: 'CASE WHEN STATUS = "A" THEN "active" ELSE "terminated" END',
      salary: 'SALARY',
      manager_id: 'LOOKUP_EMPLOYEE_ID(MANAGER_ID)'
    }
  },

  // Department structure
  departments: {
    source: 'LEGACY_DEPARTMENTS',
    transformation: {
      id: 'gen_random_uuid()',
      name: 'TRIM(DEPT_NAME)',
      code: 'TRIM(DEPT_CODE)',
      parent_department_id: 'LOOKUP_DEPARTMENT_ID(PARENT_DEPT)',
      manager_id: 'LOOKUP_EMPLOYEE_ID(MANAGER_ID)'
    }
  }
};
```

### **Data Quality Assessment**
```sql
-- Data quality checks for legacy system
SELECT 
  'EMPLOYEES' as table_name,
  COUNT(*) as total_records,
  COUNT(CASE WHEN EMAIL IS NULL OR EMAIL = '' THEN 1 END) as missing_email,
  COUNT(CASE WHEN FIRST_NAME IS NULL OR FIRST_NAME = '' THEN 1 END) as missing_firstname,
  COUNT(CASE WHEN HIRE_DATE IS NULL THEN 1 END) as missing_hire_date,
  COUNT(DISTINCT EMP_ID) as unique_emp_ids,
  COUNT(CASE WHEN EMP_ID IS NULL OR EMP_ID = '' THEN 1 END) as missing_emp_id
FROM LEGACY_EMPLOYEES;

-- Data integrity issues
SELECT 
  'ORPHANED_DEPARTMENTS' as issue_type,
  COUNT(*) as count
FROM LEGACY_DEPARTMENTS d
WHERE d.PARENT_DEPT IS NOT NULL 
  AND d.PARENT_DEPT NOT IN (SELECT DEPT_CODE FROM LEGACY_DEPARTMENTS);
```

---

## 🔧 **MIGRATION STRATEGY**

### **Migration Approach: Big Bang vs Phased**
```yaml
Recommended Approach: Hybrid (Phased with Parallel Run)

Phase 1 - Preparation (4 weeks):
  - Data analysis and cleansing
  - Migration scripts development
  - Test environment setup
  - User training preparation

Phase 2 - Pilot Migration (2 weeks):
  - Small department migration (IT Department)
  - Parallel running with legacy system
  - Issue identification and resolution
  - User feedback collection

Phase 3 - Full Migration (1 week):
  - Complete data migration
  - System cutover
  - Legacy system decommissioning
  - Post-migration validation
```

### **Migration Timeline**
```mermaid
gantt
    title Talent Management Migration Timeline
    dateFormat  YYYY-MM-DD
    section Preparation
    Data Analysis           :prep1, 2025-09-01, 7d
    Script Development      :prep2, after prep1, 14d
    Environment Setup       :prep3, after prep1, 7d
    Testing Framework       :prep4, after prep2, 7d
    
    section Pilot Migration
    IT Dept Migration       :pilot1, after prep4, 3d
    Parallel Testing        :pilot2, after pilot1, 7d
    Issue Resolution        :pilot3, after pilot2, 4d
    
    section Full Migration
    Data Extraction         :full1, after pilot3, 1d
    Data Transformation     :full2, after full1, 1d
    Data Loading           :full3, after full2, 1d
    System Cutover         :full4, after full3, 1d
    Validation            :full5, after full4, 2d
```

---

## 💾 **MIGRATION IMPLEMENTATION**

### **Migration Tools & Scripts**

#### **1. Data Extraction Script (Python)**
```python
#!/usr/bin/env python3
"""
Legacy Data Extraction Script
Extracts data from legacy HRIS system and saves to staging files
"""

import pyodbc
import pandas as pd
import json
import logging
from datetime import datetime
import os

class LegacyDataExtractor:
    def __init__(self, connection_string, output_dir):
        self.connection_string = connection_string
        self.output_dir = output_dir
        self.logger = self._setup_logging()
        
    def _setup_logging(self):
        logging.basicConfig(
            level=logging.INFO,
            format='%(asctime)s - %(levelname)s - %(message)s',
            handlers=[
                logging.FileHandler(f'migration_{datetime.now().strftime("%Y%m%d")}.log'),
                logging.StreamHandler()
            ]
        )
        return logging.getLogger(__name__)
    
    def extract_employees(self):
        """Extract employee data from legacy system"""
        query = """
        SELECT 
            EMP_ID,
            FIRST_NAME,
            LAST_NAME,
            EMAIL,
            PHONE,
            DEPARTMENT_CODE,
            POSITION_CODE,
            HIRE_DATE,
            SALARY,
            STATUS,
            MANAGER_ID,
            LAST_MODIFIED_DATE
        FROM LEGACY_EMPLOYEES
        WHERE STATUS IN ('A', 'T')
        ORDER BY EMP_ID
        """
        
        try:
            with pyodbc.connect(self.connection_string) as conn:
                df = pd.read_sql(query, conn)
                
            # Data quality checks
            self.logger.info(f"Extracted {len(df)} employee records")
            self.logger.info(f"Missing emails: {df['EMAIL'].isnull().sum()}")
            self.logger.info(f"Active employees: {(df['STATUS'] == 'A').sum()}")
            
            # Save to CSV
            output_file = os.path.join(self.output_dir, 'employees.csv')
            df.to_csv(output_file, index=False)
            self.logger.info(f"Employee data saved to {output_file}")
            
            return df
            
        except Exception as e:
            self.logger.error(f"Error extracting employees: {str(e)}")
            raise
    
    def extract_departments(self):
        """Extract department data"""
        query = """
        SELECT 
            DEPT_CODE,
            DEPT_NAME,
            PARENT_DEPT,
            MANAGER_ID,
            BUDGET,
            CREATED_DATE
        FROM LEGACY_DEPARTMENTS
        ORDER BY DEPT_CODE
        """
        
        try:
            with pyodbc.connect(self.connection_string) as conn:
                df = pd.read_sql(query, conn)
            
            # Build hierarchy level
            df['LEVEL'] = self._calculate_dept_level(df)
            
            output_file = os.path.join(self.output_dir, 'departments.csv')
            df.to_csv(output_file, index=False)
            self.logger.info(f"Department data saved to {output_file}")
            
            return df
            
        except Exception as e:
            self.logger.error(f"Error extracting departments: {str(e)}")
            raise
    
    def _calculate_dept_level(self, df):
        """Calculate department hierarchy level"""
        levels = {}
        
        def get_level(dept_code, visited=None):
            if visited is None:
                visited = set()
            
            if dept_code in visited:
                return 0  # Circular reference
            
            if dept_code in levels:
                return levels[dept_code]
            
            row = df[df['DEPT_CODE'] == dept_code]
            if row.empty:
                return 0
            
            parent = row.iloc[0]['PARENT_DEPT']
            if pd.isna(parent) or parent == '':
                levels[dept_code] = 1
                return 1
            
            visited.add(dept_code)
            parent_level = get_level(parent, visited)
            levels[dept_code] = parent_level + 1
            return levels[dept_code]
        
        return df['DEPT_CODE'].apply(get_level)

# Usage example
if __name__ == "__main__":
    connection_string = "DRIVER={SQL Server};SERVER=legacy-db;DATABASE=HRIS;UID=migration_user;PWD=secure_password"
    output_directory = "./migration_data"
    
    extractor = LegacyDataExtractor(connection_string, output_directory)
    
    # Create output directory
    os.makedirs(output_directory, exist_ok=True)
    
    # Extract data
    employees_df = extractor.extract_employees()
    departments_df = extractor.extract_departments()
```

#### **2. Data Transformation Script (Node.js)**
```typescript
// data-transformer.ts
import * as fs from 'fs';
import * as csv from 'csv-parser';
import { v4 as uuidv4 } from 'uuid';
import { Pool } from 'pg';

interface LegacyEmployee {
  EMP_ID: string;
  FIRST_NAME: string;
  LAST_NAME: string;
  EMAIL: string;
  PHONE: string;
  DEPARTMENT_CODE: string;
  POSITION_CODE: string;
  HIRE_DATE: string;
  SALARY: number;
  STATUS: string;
  MANAGER_ID: string;
}

interface TransformedUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

class DataTransformer {
  private pgPool: Pool;
  private logger: any;

  constructor(postgresConfig: any) {
    this.pgPool = new Pool(postgresConfig);
    this.logger = console; // Use proper logger in production
  }

  async transformEmployees(inputFile: string): Promise<TransformedUser[]> {
    const legacyEmployees: LegacyEmployee[] = [];
    const transformedUsers: TransformedUser[] = [];

    return new Promise((resolve, reject) => {
      fs.createReadStream(inputFile)
        .pipe(csv())
        .on('data', (data: LegacyEmployee) => {
          legacyEmployees.push(data);
        })
        .on('end', () => {
          this.logger.info(`Processing ${legacyEmployees.length} employee records`);

          for (const legacyEmp of legacyEmployees) {
            try {
              // Data validation
              if (!this.validateEmail(legacyEmp.EMAIL)) {
                this.logger.warn(`Invalid email for employee ${legacyEmp.EMP_ID}: ${legacyEmp.EMAIL}`);
                continue;
              }

              const transformedUser: TransformedUser = {
                id: uuidv4(),
                email: legacyEmp.EMAIL.toLowerCase().trim(),
                first_name: this.cleanString(legacyEmp.FIRST_NAME),
                last_name: this.cleanString(legacyEmp.LAST_NAME),
                is_active: legacyEmp.STATUS === 'A',
                created_at: new Date(legacyEmp.HIRE_DATE),
                updated_at: new Date()
              };

              transformedUsers.push(transformedUser);

            } catch (error) {
              this.logger.error(`Error transforming employee ${legacyEmp.EMP_ID}:`, error);
            }
          }

          this.logger.info(`Transformed ${transformedUsers.length} user records`);
          resolve(transformedUsers);
        })
        .on('error', reject);
    });
  }

  private validateEmail(email: string): boolean {
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    return emailRegex.test(email);
  }

  private cleanString(str: string): string {
    return str?.trim().replace(/\s+/g, ' ') || '';
  }

  async loadUsers(users: TransformedUser[]): Promise<void> {
    const client = await this.pgPool.connect();
    
    try {
      await client.query('BEGIN');

      for (const user of users) {
        const query = `
          INSERT INTO users (id, email, first_name, last_name, is_active, created_at, updated_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
          ON CONFLICT (email) DO UPDATE SET
            first_name = EXCLUDED.first_name,
            last_name = EXCLUDED.last_name,
            is_active = EXCLUDED.is_active,
            updated_at = EXCLUDED.updated_at
        `;

        await client.query(query, [
          user.id,
          user.email,
          user.first_name,
          user.last_name,
          user.is_active,
          user.created_at,
          user.updated_at
        ]);
      }

      await client.query('COMMIT');
      this.logger.info(`Loaded ${users.length} users to database`);

    } catch (error) {
      await client.query('ROLLBACK');
      this.logger.error('Error loading users:', error);
      throw error;
    } finally {
      client.release();
    }
  }
}

// Migration execution script
async function runMigration() {
  const transformer = new DataTransformer({
    host: 'localhost',
    port: 5432,
    database: 'talent_management',
    user: 'migration_user',
    password: 'secure_password'
  });

  try {
    // Transform employees to users
    const users = await transformer.transformEmployees('./migration_data/employees.csv');
    
    // Load to new database
    await transformer.loadUsers(users);

    console.log('Migration completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  runMigration();
}
```

#### **3. Migration Validation Script**
```sql
-- migration-validation.sql
-- Data validation queries to ensure migration integrity

-- 1. Record count validation
WITH migration_summary AS (
  SELECT 
    'users' as table_name,
    COUNT(*) as new_count,
    (SELECT COUNT(*) FROM legacy_employees WHERE status IN ('A', 'T')) as legacy_count
  FROM users
  
  UNION ALL
  
  SELECT 
    'employees' as table_name,
    COUNT(*) as new_count,
    (SELECT COUNT(*) FROM legacy_employees WHERE status IN ('A', 'T')) as legacy_count
  FROM employees
  
  UNION ALL
  
  SELECT 
    'departments' as table_name,
    COUNT(*) as new_count,
    (SELECT COUNT(*) FROM legacy_departments) as legacy_count
  FROM departments
)
SELECT 
  table_name,
  new_count,
  legacy_count,
  new_count - legacy_count as difference,
  CASE 
    WHEN new_count = legacy_count THEN 'PASS'
    ELSE 'FAIL'
  END as validation_status
FROM migration_summary;

-- 2. Data integrity validation
-- Check for missing relationships
SELECT 
  'Missing manager relationships' as check_name,
  COUNT(*) as issue_count
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id
WHERE e.manager_id IS NOT NULL AND m.id IS NULL;

-- Check for missing department relationships
SELECT 
  'Missing department relationships' as check_name,
  COUNT(*) as issue_count
FROM employees e
LEFT JOIN departments d ON e.department_id = d.id
WHERE e.department_id IS NOT NULL AND d.id IS NULL;

-- 3. Data quality validation
-- Check email uniqueness
SELECT 
  'Duplicate emails' as check_name,
  COUNT(*) - COUNT(DISTINCT email) as issue_count
FROM users;

-- Check for null critical fields
SELECT 
  'Missing first names' as check_name,
  COUNT(*) as issue_count
FROM users
WHERE first_name IS NULL OR first_name = '';

-- 4. Business logic validation
-- Salary range validation
SELECT 
  'Invalid salary ranges' as check_name,
  COUNT(*) as issue_count
FROM employees
WHERE salary < 0 OR salary > 1000000000; -- Adjust based on business rules

-- Hire date validation
SELECT 
  'Invalid hire dates' as check_name,
  COUNT(*) as issue_count
FROM employees
WHERE hire_date > CURRENT_DATE OR hire_date < '1900-01-01';
```

### **Migration Scripts Execution Order**
```bash
#!/bin/bash
# migration-execution.sh

set -e  # Exit on any error

echo "Starting Talent Management Migration Process..."
echo "================================================"

# Step 1: Backup legacy system
echo "Step 1: Creating legacy system backup..."
pg_dump legacy_hris > "./backups/legacy_backup_$(date +%Y%m%d_%H%M%S).sql"

# Step 2: Extract legacy data
echo "Step 2: Extracting legacy data..."
python3 legacy_data_extractor.py

# Step 3: Validate extracted data
echo "Step 3: Validating extracted data..."
python3 data_quality_checker.py

# Step 4: Transform and load data
echo "Step 4: Transforming and loading data..."
npm run migration:transform

# Step 5: Run validation checks
echo "Step 5: Running validation checks..."
psql -d talent_management -f migration-validation.sql > validation_report.txt

# Step 6: Generate migration report
echo "Step 6: Generating migration report..."
python3 generate_migration_report.py

echo "Migration process completed!"
echo "Check validation_report.txt for details"
```

---

## 🔍 **DATA QUALITY & CLEANSING**

### **Data Quality Issues & Solutions**
```yaml
Common Data Quality Issues:

1. Email Duplicates:
   Problem: Multiple employees with same email
   Solution: Identify primary record, create unique emails for duplicates
   Script: UPDATE users SET email = CONCAT(email, '+', employee_number) WHERE duplicate

2. Missing Manager Relationships:
   Problem: Manager IDs that don't exist in employee table
   Solution: Set manager_id to NULL, create hierarchy fix task
   Script: UPDATE employees SET manager_id = NULL WHERE manager_id NOT IN (SELECT id FROM employees)

3. Inconsistent Department Codes:
   Problem: Department codes with different formats
   Solution: Standardize department codes using mapping table
   Script: UPDATE departments SET code = UPPER(TRIM(code))

4. Invalid Dates:
   Problem: Future hire dates, invalid date formats
   Solution: Set default dates, manual review for edge cases
   Script: UPDATE employees SET hire_date = '2020-01-01' WHERE hire_date > CURRENT_DATE

5. Salary Anomalies:
   Problem: Zero salaries, unrealistic amounts
   Solution: Flag for manual review, set industry averages
   Script: UPDATE employees SET salary = NULL WHERE salary <= 0 OR salary > 10000000000
```

### **Data Cleansing Pipeline**
```python
# data_cleansing.py
import pandas as pd
import re
from datetime import datetime

class DataCleanser:
    def __init__(self):
        self.errors = []
        self.warnings = []

    def cleanse_employees(self, df):
        """Comprehensive employee data cleansing"""
        original_count = len(df)
        
        # 1. Email standardization
        df['EMAIL'] = df['EMAIL'].str.lower().str.strip()
        df['EMAIL'] = df['EMAIL'].apply(self.fix_email_typos)
        
        # 2. Name standardization
        df['FIRST_NAME'] = df['FIRST_NAME'].apply(self.standardize_name)
        df['LAST_NAME'] = df['LAST_NAME'].apply(self.standardize_name)
        
        # 3. Phone number standardization
        df['PHONE'] = df['PHONE'].apply(self.standardize_phone)
        
        # 4. Date validation
        df['HIRE_DATE'] = pd.to_datetime(df['HIRE_DATE'], errors='coerce')
        invalid_dates = df['HIRE_DATE'].isna().sum()
        if invalid_dates > 0:
            self.warnings.append(f"Found {invalid_dates} invalid hire dates")
        
        # 5. Salary validation
        df.loc[df['SALARY'] <= 0, 'SALARY'] = None
        df.loc[df['SALARY'] > 1000000000, 'SALARY'] = None  # Flag unrealistic salaries
        
        # 6. Remove duplicates based on email
        duplicates = df.duplicated(subset=['EMAIL'], keep='first')
        df = df[~duplicates]
        
        final_count = len(df)
        self.warnings.append(f"Removed {original_count - final_count} duplicate/invalid records")
        
        return df

    def fix_email_typos(self, email):
        """Fix common email typos"""
        if pd.isna(email):
            return email
            
        # Common domain typos
        typo_fixes = {
            'gmial.com': 'gmail.com',
            'gmail.co': 'gmail.com',
            'yahoo.co': 'yahoo.com',
            'permata.co': 'permata.com'
        }
        
        for typo, correct in typo_fixes.items():
            email = email.replace(typo, correct)
        
        return email

    def standardize_name(self, name):
        """Standardize name format"""
        if pd.isna(name):
            return name
        
        # Remove extra spaces, proper case
        name = re.sub(r'\s+', ' ', str(name).strip())
        return name.title()

    def standardize_phone(self, phone):
        """Standardize phone number format"""
        if pd.isna(phone):
            return phone
        
        # Remove all non-digit characters
        phone = re.sub(r'\D', '', str(phone))
        
        # Indonesian phone format
        if phone.startswith('62'):
            return f"+{phone}"
        elif phone.startswith('0'):
            return f"+62{phone[1:]}"
        elif len(phone) >= 9:
            return f"+62{phone}"
        
        return phone
```

---

## 🛡 **RISK MITIGATION & ROLLBACK STRATEGY**

### **Migration Risks Assessment**
```yaml
Risk Matrix:

High Impact / High Probability:
  - Data corruption during migration
  - Incomplete data mapping
  - Performance degradation
  
High Impact / Medium Probability:
  - Integration failures with existing systems
  - User access issues post-migration
  - File/document loss

Medium Impact / High Probability:
  - Extended downtime beyond planned window
  - User training inadequacy
  - Report generation issues

Low Impact / Medium Probability:
  - Minor data formatting issues
  - Temporary performance impacts
  - Historical data access delays
```

### **Rollback Strategy**
```sql
-- rollback-strategy.sql
-- Comprehensive rollback plan

-- 1. Pre-migration snapshot
CREATE SCHEMA migration_backup;

-- Backup current state before migration
CREATE TABLE migration_backup.users_backup AS SELECT * FROM users;
CREATE TABLE migration_backup.employees_backup AS SELECT * FROM employees;
CREATE TABLE migration_backup.departments_backup AS SELECT * FROM departments;

-- 2. Rollback script
DO $$
DECLARE
  rollback_start_time TIMESTAMP := NOW();
BEGIN
  -- Log rollback start
  INSERT INTO migration_log (event_type, message, timestamp) 
  VALUES ('ROLLBACK_START', 'Beginning system rollback', rollback_start_time);

  -- Step 1: Stop all application services
  -- (This would be done via deployment scripts)
  
  -- Step 2: Restore database state
  TRUNCATE TABLE users CASCADE;
  INSERT INTO users SELECT * FROM migration_backup.users_backup;
  
  TRUNCATE TABLE employees CASCADE;
  INSERT INTO employees SELECT * FROM migration_backup.employees_backup;
  
  TRUNCATE TABLE departments CASCADE;
  INSERT INTO departments SELECT * FROM migration_backup.departments_backup;
  
  -- Step 3: Reset sequences
  SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));
  
  -- Step 4: Validate rollback
  IF (SELECT COUNT(*) FROM users) != (SELECT COUNT(*) FROM migration_backup.users_backup) THEN
    RAISE EXCEPTION 'Rollback validation failed: user count mismatch';
  END IF;
  
  -- Log rollback completion
  INSERT INTO migration_log (event_type, message, timestamp) 
  VALUES ('ROLLBACK_COMPLETE', 'System rollback completed successfully', NOW());
  
  RAISE NOTICE 'Rollback completed in % seconds', 
    EXTRACT(EPOCH FROM (NOW() - rollback_start_time));
END $$;
```

### **Contingency Plans**
```yaml
Scenario 1 - Critical Data Loss:
  Actions:
    1. Immediately stop migration process
    2. Restore from pre-migration backup
    3. Investigate root cause
    4. Fix data mapping issues
    5. Restart migration with corrected scripts

Scenario 2 - Performance Issues:
  Actions:
    1. Monitor system resources
    2. Implement query optimization
    3. Add database indexes
    4. Scale infrastructure if needed
    5. Consider data archiving

Scenario 3 - User Access Problems:
  Actions:
    1. Verify authentication service
    2. Check user permissions mapping
    3. Provide temporary workarounds
    4. Fix permission scripts
    5. Re-sync user access

Scenario 4 - Integration Failures:
  Actions:
    1. Test API connectivity
    2. Verify data format compatibility
    3. Implement data transformation layers
    4. Create temporary interfaces
    5. Schedule integration fixes
```

---

## 📈 **MIGRATION MONITORING & VALIDATION**

### **Real-time Migration Monitoring**
```python
# migration_monitor.py
import psycopg2
import time
import json
from datetime import datetime

class MigrationMonitor:
    def __init__(self, source_db_config, target_db_config):
        self.source_conn = psycopg2.connect(**source_db_config)
        self.target_conn = psycopg2.connect(**target_db_config)
        
    def monitor_progress(self):
        """Monitor migration progress in real-time"""
        start_time = datetime.now()
        
        while True:
            try:
                # Get source counts
                source_counts = self.get_source_counts()
                
                # Get target counts
                target_counts = self.get_target_counts()
                
                # Calculate progress
                progress = self.calculate_progress(source_counts, target_counts)
                
                # Log progress
                self.log_progress(progress)
                
                # Check for completion
                if progress['overall_percentage'] >= 100:
                    print("Migration completed successfully!")
                    break
                    
                # Check for errors
                if self.check_for_errors():
                    print("Errors detected! Stopping monitor...")
                    break
                
                time.sleep(30)  # Check every 30 seconds
                
            except Exception as e:
                print(f"Monitor error: {e}")
                time.sleep(60)  # Wait longer on errors

    def get_source_counts(self):
        """Get record counts from source system"""
        with self.source_conn.cursor() as cursor:
            counts = {}
            
            cursor.execute("SELECT COUNT(*) FROM legacy_employees WHERE status IN ('A', 'T')")
            counts['employees'] = cursor.fetchone()[0]
            
            cursor.execute("SELECT COUNT(*) FROM legacy_departments")
            counts['departments'] = cursor.fetchone()[0]
            
            cursor.execute("SELECT COUNT(*) FROM legacy_positions")
            counts['positions'] = cursor.fetchone()[0]
            
            return counts

    def get_target_counts(self):
        """Get record counts from target system"""
        with self.target_conn.cursor() as cursor:
            counts = {}
            
            cursor.execute("SELECT COUNT(*) FROM employees")
            counts['employees'] = cursor.fetchone()[0]
            
            cursor.execute("SELECT COUNT(*) FROM departments")
            counts['departments'] = cursor.fetchone()[0]
            
            cursor.execute("SELECT COUNT(*) FROM positions")
            counts['positions'] = cursor.fetchone()[0]
            
            return counts

    def calculate_progress(self, source_counts, target_counts):
        """Calculate migration progress percentage"""
        progress = {
            'timestamp': datetime.now().isoformat(),
            'tables': {},
            'overall_percentage': 0
        }
        
        total_percentage = 0
        table_count = 0
        
        for table in source_counts:
            if source_counts[table] > 0:
                percentage = (target_counts.get(table, 0) / source_counts[table]) * 100
                progress['tables'][table] = {
                    'source_count': source_counts[table],
                    'target_count': target_counts.get(table, 0),
                    'percentage': round(percentage, 2)
                }
                total_percentage += percentage
                table_count += 1
        
        if table_count > 0:
            progress['overall_percentage'] = round(total_percentage / table_count, 2)
        
        return progress

    def log_progress(self, progress):
        """Log migration progress"""
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print(f"\n[{timestamp}] Migration Progress:")
        print(f"Overall: {progress['overall_percentage']}%")
        
        for table, stats in progress['tables'].items():
            print(f"  {table}: {stats['target_count']}/{stats['source_count']} ({stats['percentage']}%)")
```

### **Post-Migration Validation**
```sql
-- post-migration-validation.sql
-- Comprehensive validation after migration completion

-- Create validation results table
CREATE TABLE IF NOT EXISTS migration_validation_results (
  id SERIAL PRIMARY KEY,
  validation_name VARCHAR(255),
  expected_result INTEGER,
  actual_result INTEGER,
  status VARCHAR(20),
  details TEXT,
  validated_at TIMESTAMP DEFAULT NOW()
);

-- Clear previous results
TRUNCATE TABLE migration_validation_results;

-- Validation 1: Record count validation
INSERT INTO migration_validation_results (validation_name, expected_result, actual_result, status, details)
SELECT 
  'Employee count validation',
  (SELECT COUNT(*) FROM legacy_employees WHERE status IN ('A', 'T')),
  (SELECT COUNT(*) FROM employees),
  CASE 
    WHEN (SELECT COUNT(*) FROM legacy_employees WHERE status IN ('A', 'T')) = (SELECT COUNT(*) FROM employees) THEN 'PASS'
    ELSE 'FAIL'
  END,
  'Comparing total employee records between legacy and new system';

-- Validation 2: Active user validation
INSERT INTO migration_validation_results (validation_name, expected_result, actual_result, status, details)
SELECT 
  'Active user validation',
  (SELECT COUNT(*) FROM legacy_employees WHERE status = 'A'),
  (SELECT COUNT(*) FROM users WHERE is_active = true),
  CASE 
    WHEN (SELECT COUNT(*) FROM legacy_employees WHERE status = 'A') = (SELECT COUNT(*) FROM users WHERE is_active = true) THEN 'PASS'
    ELSE 'FAIL'
  END,
  'Comparing active users between systems';

-- Validation 3: Email uniqueness
INSERT INTO migration_validation_results (validation_name, expected_result, actual_result, status, details)
SELECT 
  'Email uniqueness validation',
  0,
  (SELECT COUNT(*) - COUNT(DISTINCT email) FROM users),
  CASE 
    WHEN (SELECT COUNT(*) - COUNT(DISTINCT email) FROM users) = 0 THEN 'PASS'
    ELSE 'FAIL'
  END,
  'Checking for duplicate email addresses';

-- Validation 4: Department hierarchy integrity
INSERT INTO migration_validation_results (validation_name, expected_result, actual_result, status, details)
SELECT 
  'Department hierarchy validation',
  0,
  (SELECT COUNT(*) FROM departments d1 
   LEFT JOIN departments d2 ON d1.parent_department_id = d2.id 
   WHERE d1.parent_department_id IS NOT NULL AND d2.id IS NULL),
  CASE 
    WHEN (SELECT COUNT(*) FROM departments d1 
          LEFT JOIN departments d2 ON d1.parent_department_id = d2.id 
          WHERE d1.parent_department_id IS NOT NULL AND d2.id IS NULL) = 0 THEN 'PASS'
    ELSE 'FAIL'
  END,
  'Checking for broken department hierarchy references';

-- Validation 5: Manager relationship integrity
INSERT INTO migration_validation_results (validation_name, expected_result, actual_result, status, details)
SELECT 
  'Manager relationship validation',
  0,
  (SELECT COUNT(*) FROM employees e1 
   LEFT JOIN employees e2 ON e1.manager_id = e2.id 
   WHERE e1.manager_id IS NOT NULL AND e2.id IS NULL),
  CASE 
    WHEN (SELECT COUNT(*) FROM employees e1 
          LEFT JOIN employees e2 ON e1.manager_id = e2.id 
          WHERE e1.manager_id IS NOT NULL AND e2.id IS NULL) = 0 THEN 'PASS'
    ELSE 'FAIL'
  END,
  'Checking for broken manager relationship references';

-- Generate validation summary report
SELECT 
  COUNT(*) as total_validations,
  COUNT(*) FILTER (WHERE status = 'PASS') as passed,
  COUNT(*) FILTER (WHERE status = 'FAIL') as failed,
  ROUND(COUNT(*) FILTER (WHERE status = 'PASS') * 100.0 / COUNT(*), 2) as success_rate
FROM migration_validation_results;

-- Show failed validations
SELECT validation_name, expected_result, actual_result, details
FROM migration_validation_results 
WHERE status = 'FAIL'
ORDER BY validation_name;
```

---

## 📋 **GO-LIVE CHECKLIST**

### **Pre-Go-Live Checklist (T-7 days)**
```yaml
Infrastructure Readiness:
  □ Production environment deployed and tested
  □ Database backups completed and verified
  □ Load balancers configured and tested
  □ SSL certificates installed and valid
  □ Monitoring and alerting systems active
  □ CDN configuration completed
  □ Firewall rules updated

Data Migration:
  □ All migration scripts tested in staging
  □ Data validation reports reviewed and approved
  □ Rollback procedures tested and documented
  □ Legacy system access maintained during parallel run
  □ File migration completed and verified
  □ Integration points tested with external systems

Application Readiness:
  □ All features tested and signed off
  □ Performance testing completed
  □ Security penetration testing passed
  □ User acceptance testing completed
  □ Admin interfaces functional and tested
  □ API endpoints tested and documented

Team Preparation:
  □ Support team trained on new system
  □ Escalation procedures documented
  □ Communication plan activated
  □ User training materials distributed
  □ Change management process initiated
```

### **Go-Live Day Checklist (T-Day)**
```yaml
T-4 hours (Preparation):
  □ Final database backup completed
  □ Migration team assembled and ready
  □ Communication sent to all stakeholders
  □ Legacy system maintenance mode activated
  □ Final data extraction initiated

T-2 hours (Migration):
  □ Data transformation scripts executed
  □ Data loading completed
  □ Initial validation checks passed
  □ Application deployment completed
  □ Smoke tests executed successfully

T-1 hour (Validation):
  □ Comprehensive validation suite executed
  □ Performance benchmarks verified
  □ User access tested for key accounts
  □ Integration points verified
  □ Monitoring systems showing green status

T-0 (Go-Live):
  □ Legacy system deactivated
  □ New system activated
  □ DNS changes propagated
  □ User access enabled
  □ Support team monitoring actively

T+1 hour (Post Go-Live):
  □ User login success rates monitored
  □ System performance within acceptable limits
  □ No critical errors in logs
  □ Help desk ready for user inquiries
  □ Executive dashboard showing key metrics

T+4 hours (Stabilization):
  □ All critical business processes verified
  □ User feedback collection initiated
  □ Performance optimization applied if needed
  □ Legacy system backup procedures maintained
  □ Migration success communicated to stakeholders
```

---

## 📊 **SUCCESS METRICS & REPORTING**

### **Migration Success KPIs**
```yaml
Technical Metrics:
  - Data Integrity: 100% (zero data loss)
  - Migration Time: < 8 hours (target: 4 hours)
  - System Availability: 99.9% within 24 hours post-migration
  - Performance: < 2 second page load times
  - Error Rate: < 0.1% within first week

Business Metrics:
  - User Adoption: 95% active users within 48 hours
  - Support Tickets: < 50 critical issues in first week
  - Business Process Continuity: 100% critical processes operational
  - User Satisfaction: > 4.0/5.0 in post-migration survey

Data Quality Metrics:
  - Complete Records: 99.9% of migrated records complete
  - Valid Relationships: 100% referential integrity maintained
  - Accurate Transformations: 99.8% data transformation accuracy
  - Searchable Content: 100% searchable after indexing
```

### **Migration Report Template**
```markdown
# Talent Management System Migration Report
**Migration Date**: [Date]
**Duration**: [Start Time] - [End Time] ([Total Hours])
**Team Lead**: [Name]

## Executive Summary
- Migration Status: [SUCCESS/PARTIAL/FAILED]
- Total Records Migrated: [Number]
- Data Integrity: [Percentage]
- Downtime: [Hours]
- Critical Issues: [Number]

## Migration Statistics
| Entity | Legacy Count | Migrated Count | Success Rate |
|--------|--------------|----------------|--------------|
| Users | [Number] | [Number] | [Percentage] |
| Employees | [Number] | [Number] | [Percentage] |
| Departments | [Number] | [Number] | [Percentage] |
| Performance Records | [Number] | [Number] | [Percentage] |

## Data Quality Assessment
- Email Duplicates Resolved: [Number]
- Invalid Records Flagged: [Number]
- Data Cleansing Applied: [Details]
- Manual Review Required: [Number] records

## Issues and Resolutions
| Issue | Severity | Resolution | Status |
|-------|----------|------------|--------|
| [Description] | [High/Medium/Low] | [Action Taken] | [Resolved/Pending] |

## Performance Metrics
- Average Response Time: [Milliseconds]
- Database Query Performance: [Details]
- System Resource Usage: [CPU/Memory/Disk]
- Concurrent User Capacity: [Number]

## Recommendations
1. [Recommendation 1]
2. [Recommendation 2]
3. [Recommendation 3]

## Next Steps
- [ ] User training rollout
- [ ] Performance optimization
- [ ] Legacy system decommissioning
- [ ] Post-migration support
```

---

*Dokumen ini menyediakan roadmap lengkap untuk migrasi data dari sistem lama ke Talent Management System baru dengan strategi yang aman, terukur, dan dapat dikembangkan.*
