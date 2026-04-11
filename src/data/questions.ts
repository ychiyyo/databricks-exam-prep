export type Question = {
  id: number;
  text: string;
  domain: string;
  level: "associate" | "professional";
  options: { letter: string; text: string }[];
  correctAnswer: string;
  explanation: string;
};

export const questions: Question[] = [
  {
    "id": 1,
    "text": "Which of the following benefits is provided by the array functions from Spark SQL?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Improved cluster performance"
      },
      {
        "letter": "B",
        "text": "Enhanced network throughput"
      },
      {
        "letter": "C",
        "text": "Reduced memory footprint"
      },
      {
        "letter": "D",
        "text": "Support for working with complex nested data from JSON files"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Array functions in Spark SQL (like explode, map_keys, etc.) are specifically designed to handle complex nested data structures common in JSON and other semi-structured data formats."
  },
  {
    "id": 2,
    "text": "Which of the following is hosted completely in the control plane of the classic Databricks architecture?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Spark executors"
      },
      {
        "letter": "B",
        "text": "Data storage layer"
      },
      {
        "letter": "C",
        "text": "Databricks web application and workspace"
      },
      {
        "letter": "D",
        "text": "Worker node operating systems"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The Databricks web application, workspace UI, and control plane services are all hosted in the control plane managed by Databricks. Data and compute remain in the customer's cloud account."
  },
  {
    "id": 3,
    "text": "Which of the following benefits of using the Databricks Lakehouse Platform is provided by Delta Lake?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Query optimization with predicate pushdown"
      },
      {
        "letter": "B",
        "text": "Simplified cluster autoscaling"
      },
      {
        "letter": "C",
        "text": "Integrated machine learning feature store"
      },
      {
        "letter": "D",
        "text": "Support for both batch and streaming workloads"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Delta Lake provides ACID-compliant transactions, schema enforcement, and the ability to handle both batch and streaming data in the same table, bridging data lake and data warehouse capabilities."
  },
  {
    "id": 4,
    "text": "How does the Databricks Intelligence Platform improve collaboration across teams?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "By isolating team workspaces from each other"
      },
      {
        "letter": "B",
        "text": "By enforcing role-based access control exclusively"
      },
      {
        "letter": "C",
        "text": "By providing a unified platform with shared governance and data access"
      },
      {
        "letter": "D",
        "text": "By requiring all teams to use the same notebook format"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Databricks provides unified governance, shared metastores, and collaborative notebooks that enable teams to work together while maintaining security through access controls."
  },
  {
    "id": 5,
    "text": "Which feature allows data engineers to monitor job execution and troubleshoot pipeline issues?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Spark UI only"
      },
      {
        "letter": "B",
        "text": "Databricks Jobs dashboard and run history"
      },
      {
        "letter": "C",
        "text": "External logging tools exclusively"
      },
      {
        "letter": "D",
        "text": "Cluster metrics API"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The Databricks Jobs dashboard and run history provide comprehensive visibility into job execution, logs, and metrics for troubleshooting."
  },
  {
    "id": 6,
    "text": "What is the primary purpose of Unity Catalog in the Databricks Lakehouse?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Accelerate query performance"
      },
      {
        "letter": "B",
        "text": "Provide centralized governance and fine-grained access control"
      },
      {
        "letter": "C",
        "text": "Replace Apache Spark"
      },
      {
        "letter": "D",
        "text": "Simplify cluster management"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Unity Catalog offers a three-level namespace (catalog.schema.object), role-based access, row/column-level masking, and centralized metadata governance."
  },
  {
    "id": 7,
    "text": "Which Databricks Repos feature enables version control and collaborative development?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Auto-scaling clusters"
      },
      {
        "letter": "B",
        "text": "Multi-branch support with Git integration"
      },
      {
        "letter": "C",
        "text": "Automatic data replication"
      },
      {
        "letter": "D",
        "text": "Real-time collaboration only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks Repos integrates with Git platforms to support branching, merging (via external Git), and collaborative notebook development."
  },
  {
    "id": 8,
    "text": "What does the Databricks lakehouse architecture unify?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Only data warehousing"
      },
      {
        "letter": "B",
        "text": "Only data lakes"
      },
      {
        "letter": "C",
        "text": "Data lakes and data warehouses in a single platform"
      },
      {
        "letter": "D",
        "text": "File storage systems only"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The lakehouse combines the scalability and flexibility of data lakes with the governance and performance of data warehouses using Delta Lake as the storage layer."
  },
  {
    "id": 9,
    "text": "Which of the following describes the role of the Databricks control plane?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Stores all customer data"
      },
      {
        "letter": "B",
        "text": "Manages cluster infrastructure directly"
      },
      {
        "letter": "C",
        "text": "Hosts workspace UI, orchestration, and metadata services"
      },
      {
        "letter": "D",
        "text": "Executes user queries"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The control plane provides the web interface, job orchestration, metadata management, and security services while customer data remains in the data plane."
  },
  {
    "id": 10,
    "text": "What is a key advantage of using Databricks SQL Warehouses over traditional data warehouses?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "They require manual scaling"
      },
      {
        "letter": "B",
        "text": "They use serverless compute with automatic scaling"
      },
      {
        "letter": "C",
        "text": "They cannot support BI tools"
      },
      {
        "letter": "D",
        "text": "They eliminate the need for data modeling"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks SQL Warehouses provide serverless compute with automatic scaling, separation of compute and storage, and built-in optimization without manual management."
  },
  {
    "id": 11,
    "text": "Which storage format does Databricks recommend for optimal performance in the lakehouse?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "CSV files"
      },
      {
        "letter": "B",
        "text": "Parquet with Delta Lake transaction log"
      },
      {
        "letter": "C",
        "text": "JSON without schema"
      },
      {
        "letter": "D",
        "text": "Uncompressed text files"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Delta Lake on top of Parquet provides ACID transactions, schema enforcement, time travel, and optimized performance for lakehouse workloads."
  },
  {
    "id": 12,
    "text": "How does Databricks enable data sharing across organizations?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Manual file transfers"
      },
      {
        "letter": "B",
        "text": "Delta Sharing protocol for secure, controlled data sharing"
      },
      {
        "letter": "C",
        "text": "Copying entire datasets"
      },
      {
        "letter": "D",
        "text": "Using external FTP servers"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Delta Sharing provides a secure, standardized protocol for sharing Delta tables with external organizations without moving data or managing credentials."
  },
  {
    "id": 13,
    "text": "Which Databricks component is responsible for enforcing row and column-level access control?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Spark executor"
      },
      {
        "letter": "B",
        "text": "Delta Lake transaction log"
      },
      {
        "letter": "C",
        "text": "Unity Catalog with dynamic access rules"
      },
      {
        "letter": "D",
        "text": "Cluster manager"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Unity Catalog provides fine-grained access control including row filters and column masks to restrict data visibility at query time."
  },
  {
    "id": 14,
    "text": "Which of the following describes the storage organization of a Delta table?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Single monolithic file"
      },
      {
        "letter": "B",
        "text": "Unordered collection of CSV files"
      },
      {
        "letter": "C",
        "text": "Collection of Parquet data files with transaction log and metadata"
      },
      {
        "letter": "D",
        "text": "Compressed binary archive"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Delta tables are organized as Parquet files in a directory with a _delta_log subdirectory containing transaction metadata and history."
  },
  {
    "id": 15,
    "text": "Which of the following code blocks will remove rows where age > 25 from Delta table my_table?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "DROP TABLE my_table WHERE age > 25"
      },
      {
        "letter": "B",
        "text": "TRUNCATE TABLE my_table WHERE age > 25"
      },
      {
        "letter": "C",
        "text": "DELETE FROM my_table WHERE age > 25"
      },
      {
        "letter": "D",
        "text": "REMOVE my_table ROWS WHERE age > 25"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The DELETE FROM statement is used to remove specific rows from a Delta table based on a WHERE condition."
  },
  {
    "id": 16,
    "text": "Which tool is used by Auto Loader to process data incrementally?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Apache Kafka"
      },
      {
        "letter": "B",
        "text": "Spark Structured Streaming"
      },
      {
        "letter": "C",
        "text": "Apache Flink"
      },
      {
        "letter": "D",
        "text": "RDD API"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Auto Loader uses Spark Structured Streaming to incrementally detect new files in cloud storage and process them in micro-batches."
  },
  {
    "id": 17,
    "text": "What is the primary benefit of using Auto Loader for data ingestion?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It eliminates the need for data validation"
      },
      {
        "letter": "B",
        "text": "It automatically detects and processes new files without manual scheduling"
      },
      {
        "letter": "C",
        "text": "It guarantees data integrity without ACID transactions"
      },
      {
        "letter": "D",
        "text": "It requires no schema inference"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Auto Loader monitors cloud storage locations and automatically detects new files, enabling incremental ingestion without manual file tracking."
  },
  {
    "id": 18,
    "text": "Which configuration option enables Auto Loader to automatically infer schema changes?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "schemaTracking=false"
      },
      {
        "letter": "B",
        "text": "schemaEvolution=true with cloudFiles.schemaLocation"
      },
      {
        "letter": "C",
        "text": "autoInfer=false"
      },
      {
        "letter": "D",
        "text": "schemaMode=STRICT"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Auto Loader tracks schema evolution by storing schema history at cloudFiles.schemaLocation, allowing automatic inference of new columns."
  },
  {
    "id": 19,
    "text": "How can you configure Auto Loader to handle corrupt records?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Skip processing entirely"
      },
      {
        "letter": "B",
        "text": "Use cloudFiles.validateOptions to fail fast"
      },
      {
        "letter": "C",
        "text": "Use cloudFiles.rescuePath to quarantine problematic records"
      },
      {
        "letter": "D",
        "text": "Manually delete corrupt files"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The cloudFiles.rescuePath option allows Auto Loader to save records that don't match the schema to a separate location for later analysis."
  },
  {
    "id": 20,
    "text": "Which Delta Lake operation merges new data with existing data based on matching columns?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "APPEND"
      },
      {
        "letter": "B",
        "text": "REPLACE"
      },
      {
        "letter": "C",
        "text": "MERGE (SCD Type 2)"
      },
      {
        "letter": "D",
        "text": "UPDATE"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The MERGE operation (similar to SQL UPSERT) matches rows based on a condition and updates, inserts, or deletes records atomically."
  },
  {
    "id": 21,
    "text": "What is the primary advantage of using MERGE instead of separate INSERT and UPDATE statements?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Faster execution always"
      },
      {
        "letter": "B",
        "text": "Atomic operation with no intermediate inconsistent state"
      },
      {
        "letter": "C",
        "text": "Lower memory usage"
      },
      {
        "letter": "D",
        "text": "Automatic index creation"
      }
    ],
    "correctAnswer": "B",
    "explanation": "MERGE provides atomicity—all matching rows are updated, inserted, or deleted in a single transaction, preventing inconsistencies."
  },
  {
    "id": 22,
    "text": "Which Auto Loader file detection mode uses S3 API calls to list objects?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "SQS notification mode"
      },
      {
        "letter": "B",
        "text": "Directory listing mode"
      },
      {
        "letter": "C",
        "text": "Event notification mode"
      },
      {
        "letter": "D",
        "text": "Streaming mode"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Directory listing mode polls the cloud storage directory using list object API calls to detect new files."
  },
  {
    "id": 23,
    "text": "What is the benefit of using SQS/SNS notification mode in Auto Loader over directory listing?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Always cheaper"
      },
      {
        "letter": "B",
        "text": "Faster detection of new files with fewer API calls"
      },
      {
        "letter": "C",
        "text": "No schema inference needed"
      },
      {
        "letter": "D",
        "text": "Automatic deduplication"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Event notifications are pushed to SQS/SNS as files arrive, enabling faster detection with minimal polling overhead compared to directory listing."
  },
  {
    "id": 24,
    "text": "How does Delta Lake support schema evolution during ingestion?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It rejects all new columns automatically"
      },
      {
        "letter": "B",
        "text": "With mergeSchema=true to incorporate new columns"
      },
      {
        "letter": "C",
        "text": "Only through manual schema updates"
      },
      {
        "letter": "D",
        "text": "It requires recreating the table"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The mergeSchema=true option allows Delta Lake to accept new columns from incoming data and add them to the table schema automatically."
  },
  {
    "id": 25,
    "text": "Which scenario is best suited for using Delta Lake COPY INTO command?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Real-time streaming ingestion"
      },
      {
        "letter": "B",
        "text": "Loading data from cloud object storage into tables"
      },
      {
        "letter": "C",
        "text": "Incremental file detection"
      },
      {
        "letter": "D",
        "text": "Schema inference only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "COPY INTO efficiently loads data from external locations (S3, Azure Blob, GCS) into Delta tables with support for transformations and deduplication."
  },
  {
    "id": 26,
    "text": "What does the cloudFiles.validateOptions parameter do in Auto Loader?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Enables schema validation only"
      },
      {
        "letter": "B",
        "text": "Fails the entire batch if any record has validation errors"
      },
      {
        "letter": "C",
        "text": "Skips validation checks"
      },
      {
        "letter": "D",
        "text": "Automatically fixes schema mismatches"
      }
    ],
    "correctAnswer": "B",
    "explanation": "When set, validateOptions causes Auto Loader to fail the entire batch if validation errors are encountered, ensuring data quality."
  },
  {
    "id": 27,
    "text": "Which Databricks feature allows you to track data lineage and understand data dependencies?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Cluster autoscaling"
      },
      {
        "letter": "B",
        "text": "Data Lineage and Lineage API"
      },
      {
        "letter": "C",
        "text": "Spark UI metrics"
      },
      {
        "letter": "D",
        "text": "Auto Loader only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks Lineage API provides visibility into how data flows through your pipelines, showing upstream and downstream dependencies."
  },
  {
    "id": 28,
    "text": "When configuring Auto Loader for production use, which parameter ensures exactly-once semantics?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "checkpointLocation for stateful processing"
      },
      {
        "letter": "B",
        "text": "deduplicateOnFileNames only"
      },
      {
        "letter": "C",
        "text": "Both checkpointLocation and Structured Streaming checkpoints"
      },
      {
        "letter": "D",
        "text": "Auto Loader has no exactly-once guarantee"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Exactly-once semantics require checkpoints to track processed files and Structured Streaming's built-in deduplication and state management."
  },
  {
    "id": 29,
    "text": "Which transformation can be applied directly within a COPY INTO command?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Window functions only"
      },
      {
        "letter": "B",
        "text": "Column selection, type casting, and filtering"
      },
      {
        "letter": "C",
        "text": "Machine learning model application"
      },
      {
        "letter": "D",
        "text": "Nested JSON parsing only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "COPY INTO supports SELECT transformations allowing column selection, casting, and WHERE filtering during the load."
  },
  {
    "id": 30,
    "text": "What is the role of the checkpoint location in Auto Loader streams?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Stores metadata about processed files and stream state"
      },
      {
        "letter": "B",
        "text": "Creates backups of data"
      },
      {
        "letter": "C",
        "text": "Encrypts data at rest"
      },
      {
        "letter": "D",
        "text": "Manages cluster resources"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The checkpoint directory stores offset information and processing state, enabling resumption from the last processed file without reprocessing."
  },
  {
    "id": 31,
    "text": "How should you configure Auto Loader when source files may have varying schemas?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Use strict schema mode"
      },
      {
        "letter": "B",
        "text": "Configure schemaLocation for schema tracking and evolution"
      },
      {
        "letter": "C",
        "text": "Disable schema inference"
      },
      {
        "letter": "D",
        "text": "Manually validate schema before loading"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Setting cloudFiles.schemaLocation enables Auto Loader to track and evolve schemas automatically as files with new columns arrive."
  },
  {
    "id": 32,
    "text": "Which method provides the highest throughput for ingesting large volumes of data into Delta tables?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "INSERT INTO with small batches"
      },
      {
        "letter": "B",
        "text": "Bulk COPY INTO from cloud storage"
      },
      {
        "letter": "C",
        "text": "MERGE statements only"
      },
      {
        "letter": "D",
        "text": "Manual file uploads"
      }
    ],
    "correctAnswer": "B",
    "explanation": "COPY INTO is optimized for bulk loading from cloud storage and provides the highest throughput for large data volumes."
  },
  {
    "id": 33,
    "text": "What happens when you write a streaming DataFrame to a Delta table without specifying a checkpoint location?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Data is not persisted"
      },
      {
        "letter": "B",
        "text": "Error is thrown requiring checkpoint specification"
      },
      {
        "letter": "C",
        "text": "Default checkpoint location is created"
      },
      {
        "letter": "D",
        "text": "Stream runs without recovery capability"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Checkpoint location is mandatory for streaming writes to enable recovery and exactly-once semantics. Omitting it causes an error."
  },
  {
    "id": 34,
    "text": "Which Delta Lake feature allows you to retrieve previous versions of your data?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Snapshot isolation"
      },
      {
        "letter": "B",
        "text": "Time Travel querying with AS OF syntax"
      },
      {
        "letter": "C",
        "text": "Clustering only"
      },
      {
        "letter": "D",
        "text": "Partitioning alone"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Delta Time Travel allows querying data at any point in history using AS OF TIMESTAMP or AS OF VERSION syntax."
  },
  {
    "id": 35,
    "text": "How long are Delta table transactions retained by default before VACUUM removes them?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "7 days"
      },
      {
        "letter": "B",
        "text": "30 days (configurable)"
      },
      {
        "letter": "C",
        "text": "1 day"
      },
      {
        "letter": "D",
        "text": "Indefinitely"
      }
    ],
    "correctAnswer": "B",
    "explanation": "By default, Delta retains 30 days of history for Time Travel and recovery. This can be configured via delta.logRetentionDuration."
  },
  {
    "id": 36,
    "text": "What is the purpose of running OPTIMIZE on a Delta table?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Increase schema validation"
      },
      {
        "letter": "B",
        "text": "Coalesce small files into fewer, larger files for better query performance"
      },
      {
        "letter": "C",
        "text": "Shrink table size automatically"
      },
      {
        "letter": "D",
        "text": "Enable time travel"
      }
    ],
    "correctAnswer": "B",
    "explanation": "OPTIMIZE consolidates small files into larger ones, reducing the number of files scanned during queries and improving performance."
  },
  {
    "id": 37,
    "text": "Which command removes old transaction logs and unreferenced files from Delta Lake storage?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "DELETE FROM"
      },
      {
        "letter": "B",
        "text": "DROP TABLE"
      },
      {
        "letter": "C",
        "text": "VACUUM"
      },
      {
        "letter": "D",
        "text": "TRUNCATE"
      }
    ],
    "correctAnswer": "C",
    "explanation": "VACUUM deletes unreferenced data files and old transaction logs to reduce storage costs, though it removes time travel history."
  },
  {
    "id": 38,
    "text": "When using VACUUM on a Delta table, what is the minimum retention period to preserve time travel?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Must always be at least 7 days to preserve time travel"
      },
      {
        "letter": "B",
        "text": "Configurable but minimum 1 hour if retention is needed"
      },
      {
        "letter": "C",
        "text": "No retention period affects time travel"
      },
      {
        "letter": "D",
        "text": "Time travel is always lost after VACUUM"
      }
    ],
    "correctAnswer": "A",
    "explanation": "By default, VACUUM retains files from the last 7 days even with aggressive settings, though delta.deletedFileRetentionDuration controls this."
  },
  {
    "id": 39,
    "text": "Which scenario requires using the COPY INTO command instead of Auto Loader?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "One-time bulk load of static data files"
      },
      {
        "letter": "B",
        "text": "Continuous incremental ingestion"
      },
      {
        "letter": "C",
        "text": "Streaming from message queues"
      },
      {
        "letter": "D",
        "text": "All scenarios require Auto Loader"
      }
    ],
    "correctAnswer": "A",
    "explanation": "COPY INTO is ideal for one-time or infrequent bulk loads, while Auto Loader is designed for continuous incremental ingestion."
  },
  {
    "id": 40,
    "text": "What does the inferSchema parameter do in Auto Loader?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Disables schema inference entirely"
      },
      {
        "letter": "B",
        "text": "Forces strict schema validation"
      },
      {
        "letter": "C",
        "text": "Allows Auto Loader to sample files and infer schema automatically"
      },
      {
        "letter": "D",
        "text": "Requires manual schema specification"
      }
    ],
    "correctAnswer": "C",
    "explanation": "When enabled (default), inferSchema examines sample files to automatically detect and apply the appropriate schema."
  },
  {
    "id": 41,
    "text": "Which parameter in Auto Loader specifies where schema metadata is stored for tracking evolution?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "schemaCatalog"
      },
      {
        "letter": "B",
        "text": "schemaMetadata"
      },
      {
        "letter": "C",
        "text": "cloudFiles.schemaLocation"
      },
      {
        "letter": "D",
        "text": "schemaPath"
      }
    ],
    "correctAnswer": "C",
    "explanation": "cloudFiles.schemaLocation defines the directory where Auto Loader stores schema history to track and apply schema evolution."
  },
  {
    "id": 42,
    "text": "How does Databricks Lakehouse Platform handle schema changes differently from traditional data warehouses?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It rejects all schema changes automatically"
      },
      {
        "letter": "B",
        "text": "It supports schema evolution without table recreation via Delta Lake"
      },
      {
        "letter": "C",
        "text": "Manual DDL scripts required"
      },
      {
        "letter": "D",
        "text": "Schema changes are not supported"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Delta Lake's mergeSchema and schema evolution capabilities allow adding columns and handling changes without recreating tables."
  },
  {
    "id": 43,
    "text": "What is the primary use case for Delta Lake Deletion Vectors?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Prevent all deletes"
      },
      {
        "letter": "B",
        "text": "Reduce storage overhead of DELETE operations on large tables"
      },
      {
        "letter": "C",
        "text": "Replace UPDATE operations"
      },
      {
        "letter": "D",
        "text": "Enable data compression only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Deletion Vectors mark rows as deleted in metadata without rewriting entire files, reducing I/O and storage overhead for DELETE operations."
  },
  {
    "id": 44,
    "text": "When should you use partitioning in Delta tables?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Always for all tables"
      },
      {
        "letter": "B",
        "text": "Never, it complicates querying"
      },
      {
        "letter": "C",
        "text": "When frequent filters are applied on specific columns to improve query performance"
      },
      {
        "letter": "D",
        "text": "Only for streaming tables"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Partitioning improves performance when queries frequently filter on specific columns, reducing files scanned via predicate pushdown."
  },
  {
    "id": 45,
    "text": "Which feature in Delta Lake provides Change Data Capture (CDC) functionality?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "VACUUM"
      },
      {
        "letter": "B",
        "text": "Change Data Feed (CDF)"
      },
      {
        "letter": "C",
        "text": "OPTIMIZE"
      },
      {
        "letter": "D",
        "text": "Time Travel alone"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Change Data Feed enables tracking INSERT, UPDATE, and DELETE operations on tables, allowing downstream systems to sync changes incrementally."
  },
  {
    "id": 46,
    "text": "How do you enable Change Data Feed on an existing Delta table?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ALTER TABLE with delta.enableChangeDataFeed=true"
      },
      {
        "letter": "B",
        "text": "RECREATE the table"
      },
      {
        "letter": "C",
        "text": "It's automatic for all tables"
      },
      {
        "letter": "D",
        "text": "Use COPY INTO command"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Change Data Feed is enabled at the table level using ALTER TABLE to set delta.enableChangeDataFeed=true."
  },
  {
    "id": 47,
    "text": "Which SQL function counts null values in a column during ingestion validation?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "COUNT_DISTINCT"
      },
      {
        "letter": "B",
        "text": "SUM_NULL"
      },
      {
        "letter": "C",
        "text": "COUNT_IF(column IS NULL)"
      },
      {
        "letter": "D",
        "text": "NULL_COUNT()"
      }
    ],
    "correctAnswer": "C",
    "explanation": "COUNT_IF(column IS NULL) counts rows where the specified column is null, useful for data quality checks."
  },
  {
    "id": 48,
    "text": "What is the benefit of using liquid clustering in Delta tables?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Automatic data compression"
      },
      {
        "letter": "B",
        "text": "Dynamic, continuous clustering without manual optimization"
      },
      {
        "letter": "C",
        "text": "Requires partitioning setup"
      },
      {
        "letter": "D",
        "text": "Prevents all updates"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Liquid clustering automatically organizes data during writes without requiring explicit partitioning, improving query performance dynamically."
  },
  {
    "id": 49,
    "text": "When would you use ZORDER clustering in Delta tables?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "For high-cardinality columns"
      },
      {
        "letter": "B",
        "text": "When multiple columns are frequently used in range filters together"
      },
      {
        "letter": "C",
        "text": "Always as a replacement for indexing"
      },
      {
        "letter": "D",
        "text": "Never in production"
      }
    ],
    "correctAnswer": "B",
    "explanation": "ZORDER optimizes filter performance for queries that use multiple columns by reordering files based on Z-order curve to group related data."
  },
  {
    "id": 50,
    "text": "Which parameter ensures Auto Loader deduplicates files by name during ingestion?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "deduplicateOnFileNames=true"
      },
      {
        "letter": "B",
        "text": "dedup=true"
      },
      {
        "letter": "C",
        "text": "cloudFiles.dedup"
      },
      {
        "letter": "D",
        "text": "Auto Loader never deduplicates"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The deduplicateOnFileNames parameter enables Auto Loader to skip files already processed by comparing filenames against the checkpoint."
  },
  {
    "id": 51,
    "text": "How does MERGE handle complex matching conditions in Delta Lake?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Only exact matches supported"
      },
      {
        "letter": "B",
        "text": "Supports complex ON conditions including multiple columns and functions"
      },
      {
        "letter": "C",
        "text": "Requires table joins first"
      },
      {
        "letter": "D",
        "text": "Cannot handle conditionals"
      }
    ],
    "correctAnswer": "B",
    "explanation": "MERGE's ON clause supports complex conditions with multiple columns, expressions, and functions for flexible matching logic."
  },
  {
    "id": 52,
    "text": "What is a common anti-pattern when using Auto Loader with schema evolution?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Using schemaLocation parameter"
      },
      {
        "letter": "B",
        "text": "Ignoring new columns from source"
      },
      {
        "letter": "C",
        "text": "Processing files without checkpoints"
      },
      {
        "letter": "D",
        "text": "Enabling mergeSchema for all operations"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Without checkpoints, Auto Loader cannot track processed files, leading to duplicates and loss of exactly-once semantics on resume."
  },
  {
    "id": 53,
    "text": "Which of the following commands will return the number of null values in member_id?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "COUNT(member_id)"
      },
      {
        "letter": "B",
        "text": "SUM(NULL)"
      },
      {
        "letter": "C",
        "text": "COUNT_IF(member_id IS NULL)"
      },
      {
        "letter": "D",
        "text": "COUNT_MISSING(member_id)"
      }
    ],
    "correctAnswer": "C",
    "explanation": "COUNT_IF with the IS NULL predicate counts rows where member_id is null, returning the total count of missing values."
  },
  {
    "id": 54,
    "text": "What is the primary purpose of the explode function in Spark SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Removes null values"
      },
      {
        "letter": "B",
        "text": "Flattens arrays into separate rows"
      },
      {
        "letter": "C",
        "text": "Compresses data"
      },
      {
        "letter": "D",
        "text": "Encrypts columns"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The explode function transforms an array column into separate rows, one element per row, useful for unnesting complex data structures."
  },
  {
    "id": 55,
    "text": "Which window function ranks rows without gaps in ranking?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ROW_NUMBER()"
      },
      {
        "letter": "B",
        "text": "RANK()"
      },
      {
        "letter": "C",
        "text": "DENSE_RANK()"
      },
      {
        "letter": "D",
        "text": "NTILE()"
      }
    ],
    "correctAnswer": "C",
    "explanation": "DENSE_RANK() assigns ranks without gaps, so if two rows tie for rank 1, the next rank is 2. ROW_NUMBER() always increments."
  },
  {
    "id": 56,
    "text": "How does the PIVOT operation transform data in Spark SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Creates new rows"
      },
      {
        "letter": "B",
        "text": "Rotates rows into columns based on specified aggregation"
      },
      {
        "letter": "C",
        "text": "Filters data only"
      },
      {
        "letter": "D",
        "text": "Joins multiple tables"
      }
    ],
    "correctAnswer": "B",
    "explanation": "PIVOT converts row values into columns using a specified aggregation function, useful for creating cross-tabulation summaries."
  },
  {
    "id": 57,
    "text": "Which Spark SQL function returns elements at specific indices from an array?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "GET_ARRAY_ELEMENT()"
      },
      {
        "letter": "B",
        "text": "array[index] with getitem(array, index)"
      },
      {
        "letter": "C",
        "text": "ELEMENT_AT(array, index)"
      },
      {
        "letter": "D",
        "text": "FETCH_ARRAY()"
      }
    ],
    "correctAnswer": "C",
    "explanation": "ELEMENT_AT extracts values from arrays or maps at specified indices or keys, returning the element or null if index is out of bounds."
  },
  {
    "id": 58,
    "text": "What is the output of explode on an empty array?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Single row with null"
      },
      {
        "letter": "B",
        "text": "Null value"
      },
      {
        "letter": "C",
        "text": "No rows produced"
      },
      {
        "letter": "D",
        "text": "Error is thrown"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Explode produces no rows for empty arrays, effectively filtering them out during unnesting operations."
  },
  {
    "id": 59,
    "text": "Which higher-order function applies a function to each element of an array?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "TRANSFORM()"
      },
      {
        "letter": "B",
        "text": "MAP()"
      },
      {
        "letter": "C",
        "text": "APPLY()"
      },
      {
        "letter": "D",
        "text": "FOREACH()"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The TRANSFORM() function applies a given expression to each element in an array, returning a new array with transformed values."
  },
  {
    "id": 60,
    "text": "How would you filter an array to keep only elements matching a condition?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "FILTER(array, lambda function)"
      },
      {
        "letter": "B",
        "text": "WHERE on array"
      },
      {
        "letter": "C",
        "text": "SELECT with array filtering"
      },
      {
        "letter": "D",
        "text": "DISTINCT on array"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The FILTER() function in Spark SQL applies a predicate to array elements, returning only those that satisfy the condition."
  },
  {
    "id": 61,
    "text": "Which clause is used for common table expressions (CTEs) in Spark SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "DEFINE"
      },
      {
        "letter": "B",
        "text": "WITH"
      },
      {
        "letter": "C",
        "text": "CREATE TEMP"
      },
      {
        "letter": "D",
        "text": "DECLARE"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The WITH clause defines CTEs, allowing you to define reusable subqueries within a query for better readability and reusability."
  },
  {
    "id": 62,
    "text": "What is the benefit of using CTEs in complex queries?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Improves query execution speed always"
      },
      {
        "letter": "B",
        "text": "Improves readability and allows reusing subqueries without duplication"
      },
      {
        "letter": "C",
        "text": "Replaces indexes"
      },
      {
        "letter": "D",
        "text": "Eliminates joins"
      }
    ],
    "correctAnswer": "B",
    "explanation": "CTEs improve code clarity by giving names to subqueries and enabling their reuse multiple times in the same query."
  },
  {
    "id": 63,
    "text": "How do you combine two arrays in Spark SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ARRAY_JOIN()"
      },
      {
        "letter": "B",
        "text": "CONCAT_WS()"
      },
      {
        "letter": "C",
        "text": "CONCAT(array1, array2)"
      },
      {
        "letter": "D",
        "text": "APPEND()"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The CONCAT() function merges arrays together, combining all elements into a single array."
  },
  {
    "id": 64,
    "text": "Which operation combines data from multiple sources at the row level?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "UNION"
      },
      {
        "letter": "B",
        "text": "JOIN"
      },
      {
        "letter": "C",
        "text": "MERGE"
      },
      {
        "letter": "D",
        "text": "APPEND"
      }
    ],
    "correctAnswer": "B",
    "explanation": "JOIN combines rows from multiple tables based on matching conditions, while UNION stacks results vertically."
  },
  {
    "id": 65,
    "text": "What is the difference between INNER JOIN and LEFT JOIN?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Performance only"
      },
      {
        "letter": "B",
        "text": "INNER returns only matching rows; LEFT returns all from left table plus matches from right"
      },
      {
        "letter": "C",
        "text": "No functional difference"
      },
      {
        "letter": "D",
        "text": "LEFT is deprecated"
      }
    ],
    "correctAnswer": "B",
    "explanation": "INNER JOIN returns rows where both tables match. LEFT JOIN returns all left table rows plus matching right rows (nulls for non-matches)."
  },
  {
    "id": 66,
    "text": "How do you handle duplicate rows in a transformation?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "DROP DUPLICATES"
      },
      {
        "letter": "B",
        "text": "SELECT DISTINCT to remove identical rows"
      },
      {
        "letter": "C",
        "text": "DELETE from source"
      },
      {
        "letter": "D",
        "text": "Cannot handle duplicates"
      }
    ],
    "correctAnswer": "B",
    "explanation": "DISTINCT removes duplicate rows based on all columns, or you can use dropDuplicates() in DataFrame API for specific columns."
  },
  {
    "id": 67,
    "text": "Which transformation function is used for SCD Type 1 implementation in Delta Lake?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "INSERT only"
      },
      {
        "letter": "B",
        "text": "UPDATE to overwrite old values with new"
      },
      {
        "letter": "C",
        "text": "MERGE with matched update clause"
      },
      {
        "letter": "D",
        "text": "REPLACE entire table"
      }
    ],
    "correctAnswer": "C",
    "explanation": "MERGE with an UPDATE clause in the MATCHED condition allows SCD Type 1 implementation, overwriting old values with new ones."
  },
  {
    "id": 68,
    "text": "What makes SCD Type 2 different from SCD Type 1?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Slower processing"
      },
      {
        "letter": "B",
        "text": "Maintains historical records by adding new rows with effective dates"
      },
      {
        "letter": "C",
        "text": "Deletes old records"
      },
      {
        "letter": "D",
        "text": "No actual difference"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SCD Type 2 preserves history by creating new rows with effective/expiration dates, tracking all changes over time."
  },
  {
    "id": 69,
    "text": "How would you implement SCD Type 2 using MERGE in Delta Lake?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Simple UPDATE"
      },
      {
        "letter": "B",
        "text": "MATCHED UPDATE old rows with is_current=false and INSERT new row with is_current=true"
      },
      {
        "letter": "C",
        "text": "DELETE and INSERT"
      },
      {
        "letter": "D",
        "text": "REPLACE table"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SCD Type 2 MERGE logic marks existing rows as historical (is_current=false) and inserts new rows, creating a full audit trail."
  },
  {
    "id": 70,
    "text": "Which clause in SQL window functions defines the grouping for the window?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "GROUP BY"
      },
      {
        "letter": "B",
        "text": "PARTITION BY within OVER clause"
      },
      {
        "letter": "C",
        "text": "ORDER BY"
      },
      {
        "letter": "D",
        "text": "ROWS BETWEEN"
      }
    ],
    "correctAnswer": "B",
    "explanation": "PARTITION BY in the OVER clause defines logical groups for window calculations, while ORDER BY sorts within the window."
  },
  {
    "id": 71,
    "text": "What does the ROWS BETWEEN clause control in window functions?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Number of tables to join"
      },
      {
        "letter": "B",
        "text": "The physical range of rows to include in the window calculation"
      },
      {
        "letter": "C",
        "text": "Sort order only"
      },
      {
        "letter": "D",
        "text": "Partition boundaries"
      }
    ],
    "correctAnswer": "B",
    "explanation": "ROWS BETWEEN specifies the frame size, determining which rows are included relative to the current row (e.g., UNBOUNDED PRECEDING to CURRENT ROW)."
  },
  {
    "id": 72,
    "text": "Which higher-order function calculates an aggregate over array elements?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "REDUCE()"
      },
      {
        "letter": "B",
        "text": "AGGREGATE()"
      },
      {
        "letter": "C",
        "text": "FOLD()"
      },
      {
        "letter": "D",
        "text": "All of the above"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The REDUCE() function in Spark SQL applies an aggregation function across array elements to produce a single result."
  },
  {
    "id": 73,
    "text": "How do you split a delimited string into an array in Spark SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "STRING_TO_ARRAY()"
      },
      {
        "letter": "B",
        "text": "SPLIT(string, delimiter)"
      },
      {
        "letter": "C",
        "text": "EXPLODE_STRING()"
      },
      {
        "letter": "D",
        "text": "TOKENIZE()"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The SPLIT() function separates a string by a delimiter (regex), returning an array of substrings."
  },
  {
    "id": 74,
    "text": "What is the purpose of the CAST function in data transformations?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Removes data"
      },
      {
        "letter": "B",
        "text": "Converts data from one type to another"
      },
      {
        "letter": "C",
        "text": "Creates backups"
      },
      {
        "letter": "D",
        "text": "Filters rows"
      }
    ],
    "correctAnswer": "B",
    "explanation": "CAST converts values between data types, e.g., CAST(age AS STRING) or CAST(\"123\" AS INT)."
  },
  {
    "id": 75,
    "text": "Which function handles missing values in transformation pipelines?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "IGNORE_NULL"
      },
      {
        "letter": "B",
        "text": "COALESCE() or ISNULL()"
      },
      {
        "letter": "C",
        "text": "DROP_NULL"
      },
      {
        "letter": "D",
        "text": "NULLIFY()"
      }
    ],
    "correctAnswer": "B",
    "explanation": "COALESCE returns the first non-null value from a list, and ISNULL/IFNULL provide replacements for nulls."
  },
  {
    "id": 76,
    "text": "What is the advantage of using struct data types for nested columns?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Reduces storage only"
      },
      {
        "letter": "B",
        "text": "Provides organized hierarchy for related fields and enables easy access"
      },
      {
        "letter": "C",
        "text": "Speeds up all queries"
      },
      {
        "letter": "D",
        "text": "Replaces joins"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Struct columns group related fields together, improving code organization and enabling dot-notation access (e.g., address.city)."
  },
  {
    "id": 77,
    "text": "How do you extract fields from a struct in Spark SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ARRAY_ELEMENT()"
      },
      {
        "letter": "B",
        "text": "struct_name.field_name or GET_JSON_OBJECT()"
      },
      {
        "letter": "C",
        "text": "EXTRACT()"
      },
      {
        "letter": "D",
        "text": "UNPACK()"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Struct fields are accessed using dot notation (e.g., address.city) or functions like GET_JSON_OBJECT()."
  },
  {
    "id": 78,
    "text": "Which function combines multiple strings with a separator?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "STRING_JOIN()"
      },
      {
        "letter": "B",
        "text": "CONCAT_WS(separator, col1, col2, ...)"
      },
      {
        "letter": "C",
        "text": "MERGE_STRINGS()"
      },
      {
        "letter": "D",
        "text": "CONCAT()"
      }
    ],
    "correctAnswer": "B",
    "explanation": "CONCAT_WS (concatenate with separator) joins strings with a specified delimiter, skipping nulls by default."
  },
  {
    "id": 79,
    "text": "What is the difference between UNION and UNION ALL in SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No difference"
      },
      {
        "letter": "B",
        "text": "UNION removes duplicates; UNION ALL keeps all rows including duplicates"
      },
      {
        "letter": "C",
        "text": "UNION ALL is faster always"
      },
      {
        "letter": "D",
        "text": "UNION handles nulls differently"
      }
    ],
    "correctAnswer": "B",
    "explanation": "UNION applies DISTINCT to remove duplicate rows, while UNION ALL keeps all rows including exact duplicates."
  },
  {
    "id": 80,
    "text": "How do you perform a self-join in SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "SELECT * FROM table"
      },
      {
        "letter": "B",
        "text": "JOIN a table to itself using aliases and matching conditions"
      },
      {
        "letter": "C",
        "text": "Cannot perform self-join"
      },
      {
        "letter": "D",
        "text": "CROSS JOIN only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "A self-join uses aliases (e.g., t1, t2) for the same table with conditions to relate rows within that table."
  },
  {
    "id": 81,
    "text": "Which transformation should you apply before aggregating to ensure data quality?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "PIVOT"
      },
      {
        "letter": "B",
        "text": "Data cleansing, deduplication, and null handling"
      },
      {
        "letter": "C",
        "text": "UNION"
      },
      {
        "letter": "D",
        "text": "EXPLODE"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Pre-aggregation cleansing removes bad data, duplicates, and nulls to ensure accurate aggregate results."
  },
  {
    "id": 82,
    "text": "What is the purpose of the HAVING clause in SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Filters individual rows before grouping"
      },
      {
        "letter": "B",
        "text": "Filters groups after aggregation"
      },
      {
        "letter": "C",
        "text": "Replaces WHERE"
      },
      {
        "letter": "D",
        "text": "Sorts results"
      }
    ],
    "correctAnswer": "B",
    "explanation": "HAVING filters aggregated results (groups), while WHERE filters individual rows before aggregation."
  },
  {
    "id": 83,
    "text": "How do you calculate running totals in Spark SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "SUM() with window function and ROWS BETWEEN"
      },
      {
        "letter": "B",
        "text": "Multiple self-joins"
      },
      {
        "letter": "C",
        "text": "GROUP BY only"
      },
      {
        "letter": "D",
        "text": "Cannot calculate running totals"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Window functions with SUM() and ROWS BETWEEN (e.g., UNBOUNDED PRECEDING TO CURRENT ROW) compute running totals efficiently."
  },
  {
    "id": 84,
    "text": "Which function ranks values while allowing ties to have the same rank?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ROW_NUMBER()"
      },
      {
        "letter": "B",
        "text": "RANK()"
      },
      {
        "letter": "C",
        "text": "PERCENT_RANK()"
      },
      {
        "letter": "D",
        "text": "NTILE()"
      }
    ],
    "correctAnswer": "B",
    "explanation": "RANK() assigns the same rank to tied values and skips the next rank (e.g., 1, 1, 3), while ROW_NUMBER() always increments."
  },
  {
    "id": 85,
    "text": "What does the NTILE(n) function do?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Numbers rows sequentially"
      },
      {
        "letter": "B",
        "text": "Divides rows into n buckets and assigns bucket numbers"
      },
      {
        "letter": "C",
        "text": "Calculates percentiles"
      },
      {
        "letter": "D",
        "text": "Removes nulls"
      }
    ],
    "correctAnswer": "B",
    "explanation": "NTILE(n) distributes rows into n equal-sized buckets (or as close as possible), useful for quartiles or percentiles."
  },
  {
    "id": 86,
    "text": "How would you calculate the median value using window functions?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "MEDIAN() window function"
      },
      {
        "letter": "B",
        "text": "PERCENTILE_CONT(0.5) or PERCENTILE_DISC(0.5)"
      },
      {
        "letter": "C",
        "text": "AVG() only"
      },
      {
        "letter": "D",
        "text": "Cannot calculate median"
      }
    ],
    "correctAnswer": "B",
    "explanation": "PERCENTILE_CONT(0.5) returns the exact 50th percentile (median), while PERCENTILE_DISC uses discrete values."
  },
  {
    "id": 87,
    "text": "What transformation is needed to convert nested JSON into multiple rows?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "FLATTEN() only"
      },
      {
        "letter": "B",
        "text": "explode() function on array or map columns"
      },
      {
        "letter": "C",
        "text": "SELECT *"
      },
      {
        "letter": "D",
        "text": "No transformation possible"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The explode() function unnests arrays and maps into separate rows, flattening nested JSON structures."
  },
  {
    "id": 88,
    "text": "Which function returns key-value pairs from a map as separate rows?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "EXPLODE()"
      },
      {
        "letter": "B",
        "text": "EXPLODE(map_column) or EXPLODE(struct_column)"
      },
      {
        "letter": "C",
        "text": "MAP_EXPLODE()"
      },
      {
        "letter": "D",
        "text": "UNNEST()"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Exploding a map column produces one row per key-value pair with separate columns for key and value."
  },
  {
    "id": 89,
    "text": "What is the output of a LEFT ANTI JOIN?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "All rows from both tables"
      },
      {
        "letter": "B",
        "text": "Only rows from left table that have no match in right table"
      },
      {
        "letter": "C",
        "text": "Only matched rows"
      },
      {
        "letter": "D",
        "text": "All rows from left table"
      }
    ],
    "correctAnswer": "B",
    "explanation": "LEFT ANTI JOIN returns only left table rows with no corresponding match in the right table, useful for finding missing data."
  },
  {
    "id": 90,
    "text": "When should you use a CROSS JOIN?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Always by default"
      },
      {
        "letter": "B",
        "text": "To create Cartesian product of all row combinations"
      },
      {
        "letter": "C",
        "text": "For most queries"
      },
      {
        "letter": "D",
        "text": "Never in production"
      }
    ],
    "correctAnswer": "B",
    "explanation": "CROSS JOIN produces a Cartesian product, matching every row from the left table with every row from the right, typically used for generating combinations."
  },
  {
    "id": 91,
    "text": "How do you implement incremental updates using Change Data Feed in Delta Lake?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Manual file comparison"
      },
      {
        "letter": "B",
        "text": "Read CDF to identify INSERTs, UPDATEs, DELETEs and apply downstream"
      },
      {
        "letter": "C",
        "text": "Full table reload"
      },
      {
        "letter": "D",
        "text": "Not possible"
      }
    ],
    "correctAnswer": "B",
    "explanation": "CDF tracks changes by operation type, allowing downstream systems to apply only INSERT, UPDATE, and DELETE operations incrementally."
  },
  {
    "id": 92,
    "text": "Which transformation pattern is used to standardize data formats across sources?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Passthrough"
      },
      {
        "letter": "B",
        "text": "Cleansing and normalization (lowercase, trim, date formatting)"
      },
      {
        "letter": "C",
        "text": "Sampling"
      },
      {
        "letter": "D",
        "text": "Compression"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Standardization transformations ensure consistent formatting across data sources for comparison and joins."
  },
  {
    "id": 93,
    "text": "Data engineer wants relational object for single session, no physical data copy — which to create?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "External table"
      },
      {
        "letter": "B",
        "text": "Managed table"
      },
      {
        "letter": "C",
        "text": "Permanent view"
      },
      {
        "letter": "D",
        "text": "Temporary view"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Temporary views exist only for the session duration and are defined as queries without creating physical copies of data."
  },
  {
    "id": 94,
    "text": "When is using a cluster pool the right approach?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "When automated reports need to refresh quickly without initialization delay"
      },
      {
        "letter": "B",
        "text": "For one-time ad-hoc analyses"
      },
      {
        "letter": "C",
        "text": "When minimizing costs is the priority"
      },
      {
        "letter": "D",
        "text": "Never in production"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Cluster pools pre-provision clusters for faster attachment, ideal for recurring automated jobs that need low latency."
  },
  {
    "id": 95,
    "text": "What is the most likely reason historical data is unavailable for Time Travel?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "VACUUM was run, removing old transaction logs"
      },
      {
        "letter": "B",
        "text": "Table was truncated"
      },
      {
        "letter": "C",
        "text": "Disk space is full"
      },
      {
        "letter": "D",
        "text": "Clustering was applied"
      }
    ],
    "correctAnswer": "A",
    "explanation": "VACUUM removes unreferenced files and old transaction logs, making historical data inaccessible for time travel queries."
  },
  {
    "id": 96,
    "text": "How should error handling be implemented in production data pipelines?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Ignore all errors silently"
      },
      {
        "letter": "B",
        "text": "Try-catch blocks with logging, alerting, and graceful failure modes"
      },
      {
        "letter": "C",
        "text": "Fail fast without notification"
      },
      {
        "letter": "D",
        "text": "Manual intervention always"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Production pipelines require comprehensive error handling with logging, monitoring, and alerts to enable quick resolution."
  },
  {
    "id": 97,
    "text": "Which Databricks Jobs feature enables automated retry on failure?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Task dependencies"
      },
      {
        "letter": "B",
        "text": "Max retries configuration with exponential backoff"
      },
      {
        "letter": "C",
        "text": "Cluster pools"
      },
      {
        "letter": "D",
        "text": "No retry capability"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Jobs support configurable max retries with exponential backoff, automatically re-running failed tasks until success or max attempts."
  },
  {
    "id": 98,
    "text": "What is the benefit of using multi-task jobs in Databricks?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Single task only"
      },
      {
        "letter": "B",
        "text": "Define task dependencies, handle errors per task, and rerun specific failed tasks"
      },
      {
        "letter": "C",
        "text": "Always faster"
      },
      {
        "letter": "D",
        "text": "No benefit"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Multi-task jobs enable complex workflows with task dependencies, allowing partial retries and better error isolation."
  },
  {
    "id": 99,
    "text": "How do you monitor a Databricks job in production?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Manual checks only"
      },
      {
        "letter": "B",
        "text": "Metrics API, alerts on failure/timeout, and execution logs"
      },
      {
        "letter": "C",
        "text": "No monitoring possible"
      },
      {
        "letter": "D",
        "text": "Email notifications only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Production monitoring uses Databricks Metrics API, configured alerts for failures and timeouts, and detailed execution logs."
  },
  {
    "id": 100,
    "text": "Which scheduling option ensures a job runs at a specific time daily?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Trigger on file arrival only"
      },
      {
        "letter": "B",
        "text": "Cron schedule (0 9 * * * for 9 AM daily)"
      },
      {
        "letter": "C",
        "text": "Manual execution"
      },
      {
        "letter": "D",
        "text": "Not possible"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Cron schedules specify recurrence patterns; \"0 9 * * *\" runs every day at 9 AM in the workspace timezone."
  },
  {
    "id": 101,
    "text": "What should be included in a data quality check before production ingestion?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "File size only"
      },
      {
        "letter": "B",
        "text": "Row counts, null percentages, schema validation, and outlier detection"
      },
      {
        "letter": "C",
        "text": "No checks needed"
      },
      {
        "letter": "D",
        "text": "File naming only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Production data quality gates validate schema, row counts, nulls, and outliers to catch issues before downstream consumption."
  },
  {
    "id": 102,
    "text": "How are Databricks Workflows different from standard SQL jobs?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No difference"
      },
      {
        "letter": "B",
        "text": "Workflows support multi-task orchestration with dependencies and notifications"
      },
      {
        "letter": "C",
        "text": "Workflows are slower"
      },
      {
        "letter": "D",
        "text": "Workflows cannot handle errors"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks Workflows (Jobs 2.0) provide multi-task DAGs, task dependencies, per-task retries, and rich notifications."
  },
  {
    "id": 103,
    "text": "What is the purpose of task dependencies in Databricks Jobs?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Slows down execution"
      },
      {
        "letter": "B",
        "text": "Define execution order and data flow, ensuring tasks run in proper sequence"
      },
      {
        "letter": "C",
        "text": "Not recommended"
      },
      {
        "letter": "D",
        "text": "For documentation only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Task dependencies ensure pipelines execute in correct order, with downstream tasks receiving outputs from upstream tasks."
  },
  {
    "id": 104,
    "text": "Which approach minimizes cluster startup time for recurring production jobs?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Create new cluster each time"
      },
      {
        "letter": "B",
        "text": "Use job clusters with cluster pools for faster provisioning"
      },
      {
        "letter": "C",
        "text": "Manual cluster management"
      },
      {
        "letter": "D",
        "text": "Not possible"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Cluster pools maintain idle clusters for quick reuse, reducing startup time from minutes to seconds for production jobs."
  },
  {
    "id": 105,
    "text": "How do you handle schema drift in production pipelines?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Ignore new columns"
      },
      {
        "letter": "B",
        "text": "Enable mergeSchema=true and validate against expectations"
      },
      {
        "letter": "C",
        "text": "Manually update schemas"
      },
      {
        "letter": "D",
        "text": "Fail without handling"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Production pipelines should enable schema evolution with validation, logging changes for auditing and downstream impact analysis."
  },
  {
    "id": 106,
    "text": "What is a key principle for production pipeline design?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Single monolithic task"
      },
      {
        "letter": "B",
        "text": "Idempotent operations that produce same result regardless of retries"
      },
      {
        "letter": "C",
        "text": "No error handling"
      },
      {
        "letter": "D",
        "text": "No validation"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Idempotency ensures safe retries without duplication; operations should be designed to produce identical results on repeat execution."
  },
  {
    "id": 107,
    "text": "How should alerting be configured for critical production pipelines?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No alerting needed"
      },
      {
        "letter": "B",
        "text": "Multi-channel alerts (email, Slack) on failure/timeout with severity levels"
      },
      {
        "letter": "C",
        "text": "Manual monitoring only"
      },
      {
        "letter": "D",
        "text": "Alerts once per week"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Critical pipeline alerts should be immediate, multi-channel, and severity-based to enable fast incident response."
  },
  {
    "id": 108,
    "text": "Which Git operation must be performed externally using Git hosting services?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Push to remote"
      },
      {
        "letter": "B",
        "text": "Clone"
      },
      {
        "letter": "C",
        "text": "Merge pull requests"
      },
      {
        "letter": "D",
        "text": "Commit"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Databricks Repos support clone and pull, but merging pull requests requires the external Git hosting service (GitHub, GitLab, etc.)."
  },
  {
    "id": 109,
    "text": "What main benefit does Repos offer for collaborative development?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Faster execution"
      },
      {
        "letter": "B",
        "text": "Working with multiple development branches and version control"
      },
      {
        "letter": "C",
        "text": "Automatic testing"
      },
      {
        "letter": "D",
        "text": "No benefit over shared notebooks"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Repos enables branching, conflict resolution, and versioning, supporting team-based development with rollback capabilities."
  },
  {
    "id": 110,
    "text": "How would you implement CI/CD for Databricks jobs?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Manual deployment only"
      },
      {
        "letter": "B",
        "text": "REST API or Databricks CLI with Git-based CI/CD tools"
      },
      {
        "letter": "C",
        "text": "No CI/CD available"
      },
      {
        "letter": "D",
        "text": "Direct UI changes in production"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks jobs can be deployed via REST API or CLI, integrating with GitHub Actions, GitLab CI, or other CI/CD platforms."
  },
  {
    "id": 111,
    "text": "What is the purpose of Asset Bundles (DABs) in Databricks?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "File storage"
      },
      {
        "letter": "B",
        "text": "Define infrastructure-as-code for jobs, pipelines, and resources in YAML"
      },
      {
        "letter": "C",
        "text": "Cluster management only"
      },
      {
        "letter": "D",
        "text": "Not recommended"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Asset Bundles provide YAML-based IaC for defining Databricks jobs, pipelines, SQL dashboards, and models for reproducible deployments."
  },
  {
    "id": 112,
    "text": "How do you deploy a Databricks Workflow using Asset Bundles?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Manual UI clicks"
      },
      {
        "letter": "B",
        "text": "Define in YAML and deploy with `databricks bundle deploy`"
      },
      {
        "letter": "C",
        "text": "REST API only"
      },
      {
        "letter": "D",
        "text": "Cannot use bundles for workflows"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Asset Bundles define jobs/pipelines in YAML with the `databricks bundle deploy` command for consistent, version-controlled deployments."
  },
  {
    "id": 113,
    "text": "What is the benefit of defining environments in Asset Bundles?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No benefit"
      },
      {
        "letter": "B",
        "text": "Support different configs (dev/staging/prod) with single YAML source"
      },
      {
        "letter": "C",
        "text": "Slower deployment"
      },
      {
        "letter": "D",
        "text": "Not supported"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Environments in DABs allow parameterized configs for different stages, reducing duplication and enabling safe promotion."
  },
  {
    "id": 114,
    "text": "How can you ensure production jobs use the latest code?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Hard-code paths"
      },
      {
        "letter": "B",
        "text": "Use Repos with branch configuration and auto-sync"
      },
      {
        "letter": "C",
        "text": "Manual code updates"
      },
      {
        "letter": "D",
        "text": "No way to automate"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Jobs can reference Databricks Repos with specific branches, automatically picking up the latest committed code."
  },
  {
    "id": 115,
    "text": "Which testing approach is recommended before deploying pipelines to production?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No testing needed"
      },
      {
        "letter": "B",
        "text": "Unit tests, integration tests with sample data, and dry-runs"
      },
      {
        "letter": "C",
        "text": "Manual testing only"
      },
      {
        "letter": "D",
        "text": "Skipped in production"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Production deployments should include unit tests, integration tests with representative data, and dry-run validations."
  },
  {
    "id": 116,
    "text": "How can a data lakehouse architecture resolve reporting inconsistencies between teams?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Separate data silos for each team"
      },
      {
        "letter": "B",
        "text": "Single source of truth with unified access controls and governance"
      },
      {
        "letter": "C",
        "text": "Multiple data warehouses"
      },
      {
        "letter": "D",
        "text": "No solution available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The lakehouse provides a single governed source of truth accessed by all teams, eliminating silos and inconsistencies."
  },
  {
    "id": 117,
    "text": "Which data lakehouse feature improves data quality over traditional data lake?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Eliminates all data quality issues"
      },
      {
        "letter": "B",
        "text": "ACID-compliant transactions with schema enforcement"
      },
      {
        "letter": "C",
        "text": "No data quality improvements"
      },
      {
        "letter": "D",
        "text": "Requires external validation only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Delta Lake's ACID transactions and schema enforcement prevent data corruption and enforce data contracts compared to raw data lakes."
  },
  {
    "id": 118,
    "text": "What is the primary role of data governance in the lakehouse?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Slows down innovation"
      },
      {
        "letter": "B",
        "text": "Ensure data quality, compliance, privacy, and secure access across the organization"
      },
      {
        "letter": "C",
        "text": "Not needed in modern systems"
      },
      {
        "letter": "D",
        "text": "Documentation only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Data governance provides frameworks for quality, compliance, and security while enabling innovation through clear policies."
  },
  {
    "id": 119,
    "text": "How does Unity Catalog enforce data access controls?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Does not enforce controls"
      },
      {
        "letter": "B",
        "text": "RBAC with row/column-level filtering and masking rules"
      },
      {
        "letter": "C",
        "text": "File-level access only"
      },
      {
        "letter": "D",
        "text": "No access control available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Unity Catalog provides fine-grained access control with dynamic row filters and column masks applied at query time."
  },
  {
    "id": 120,
    "text": "What is a data quality expectation in Databricks Lakehouse Flow?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Optional annotations"
      },
      {
        "letter": "B",
        "text": "Enforceable rules on columns validated at ingestion, failing pipelines on violations"
      },
      {
        "letter": "C",
        "text": "Suggestions only"
      },
      {
        "letter": "D",
        "text": "Not enforced"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Lakehouse Flow expectations define quality thresholds (non-null, range, etc.) and fail pipelines if data doesn't meet standards."
  },
  {
    "id": 121,
    "text": "How can you track data lineage in the Databricks Lakehouse?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Manual documentation only"
      },
      {
        "letter": "B",
        "text": "Lineage API and workspace UI showing upstream/downstream dependencies"
      },
      {
        "letter": "C",
        "text": "Not possible"
      },
      {
        "letter": "D",
        "text": "Requires external tools only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks provides built-in lineage tracking through the API and UI, visualizing data flow through pipelines."
  },
  {
    "id": 122,
    "text": "What is the purpose of the Bronze layer in Medallion Architecture?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Final reports"
      },
      {
        "letter": "B",
        "text": "Raw ingestion, minimal transformations, preserves source data exactly"
      },
      {
        "letter": "C",
        "text": "Joined analysis-ready data"
      },
      {
        "letter": "D",
        "text": "Not used"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Bronze holds raw source data with minimal changes, serving as the immutable source of truth for the medallion architecture."
  },
  {
    "id": 123,
    "text": "What transformations occur in the Silver layer?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No transformations"
      },
      {
        "letter": "B",
        "text": "Cleansing, validation, deduplication, and joining Bronze data"
      },
      {
        "letter": "C",
        "text": "Final business logic"
      },
      {
        "letter": "D",
        "text": "Reporting only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Silver layer cleans and standardizes Bronze data, removing duplicates and preparing for downstream analytics."
  },
  {
    "id": 124,
    "text": "Which layer in Medallion Architecture contains business-ready aggregated data?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Bronze"
      },
      {
        "letter": "B",
        "text": "Silver"
      },
      {
        "letter": "C",
        "text": "Gold"
      },
      {
        "letter": "D",
        "text": "All layers equally"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Gold contains refined, aggregated data optimized for reporting, BI, and end-user queries."
  },
  {
    "id": 125,
    "text": "How should PII (Personally Identifiable Information) be handled in the lakehouse?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Store unencrypted in Bronze"
      },
      {
        "letter": "B",
        "text": "Encrypt at rest, use column masks in Unity Catalog, limit access"
      },
      {
        "letter": "C",
        "text": "Not needed for governance"
      },
      {
        "letter": "D",
        "text": "Keep in separate uncontrolled systems"
      }
    ],
    "correctAnswer": "B",
    "explanation": "PII requires encryption, access controls, and column-level masking to meet compliance requirements (GDPR, HIPAA, etc.)."
  },
  {
    "id": 126,
    "text": "What is a row-level security rule in Unity Catalog?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Applies encryption"
      },
      {
        "letter": "B",
        "text": "Filters rows based on user attributes, restricting view of sensitive data"
      },
      {
        "letter": "C",
        "text": "Not supported"
      },
      {
        "letter": "D",
        "text": "Only for administrators"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Row filters dynamically hide rows based on user attributes (e.g., show only data where region = user_region)."
  },
  {
    "id": 127,
    "text": "How do column masks protect sensitive data in Unity Catalog?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Not supported"
      },
      {
        "letter": "B",
        "text": "Replace sensitive values (SSN, salary) with masked versions for unauthorized users"
      },
      {
        "letter": "C",
        "text": "Slow queries"
      },
      {
        "letter": "D",
        "text": "Prevents all access"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Column masks replace PII values (e.g., XXX-XX-1234 for SSN) for users without specific permissions."
  },
  {
    "id": 128,
    "text": "What is Delta Sharing and its primary benefit?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Share notebooks only"
      },
      {
        "letter": "B",
        "text": "Securely share Delta tables across organizations without copying data"
      },
      {
        "letter": "C",
        "text": "Internal sharing only"
      },
      {
        "letter": "D",
        "text": "Not recommended"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Delta Sharing provides a standardized protocol for sharing select tables with external partners, maintaining data control."
  },
  {
    "id": 129,
    "text": "How does data quality monitoring differ from data governance?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Same thing"
      },
      {
        "letter": "B",
        "text": "Quality monitoring detects issues; governance defines policies and prevents access violations"
      },
      {
        "letter": "C",
        "text": "Not related"
      },
      {
        "letter": "D",
        "text": "No difference exists"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Quality monitoring detects data anomalies, while governance defines policies for access, compliance, and data usage."
  },
  {
    "id": 130,
    "text": "Which Lakehouse Flow feature helps identify data quality issues?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Only metadata"
      },
      {
        "letter": "B",
        "text": "Expectations with rule violations logged and visualized in UI"
      },
      {
        "letter": "C",
        "text": "No quality checking"
      },
      {
        "letter": "D",
        "text": "Manual inspection only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Lakehouse Flow tracks expectation violations per table version, enabling root cause analysis and data quality trending."
  },
  {
    "id": 131,
    "text": "An upstream system passes a date variable via the Jobs API. Which code creates the date variable for use in a notebook?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "spark.sql.variable()"
      },
      {
        "letter": "B",
        "text": "os.environ[\"date\"]"
      },
      {
        "letter": "C",
        "text": "sys.argv"
      },
      {
        "letter": "D",
        "text": "databricks.notebook.run()"
      },
      {
        "letter": "E",
        "text": "dbutils.widgets.get(\"date\")"
      }
    ],
    "correctAnswer": "E",
    "explanation": "dbutils.widgets.get() retrieves job parameter values passed from the Jobs API for use in notebook code."
  },
  {
    "id": 132,
    "text": "What is the minimal set of permissions required to start and attach to a configured cluster?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "View privileges"
      },
      {
        "letter": "B",
        "text": "Read privileges"
      },
      {
        "letter": "C",
        "text": "Attach privileges"
      },
      {
        "letter": "D",
        "text": "Can Restart privileges"
      },
      {
        "letter": "E",
        "text": "Can Manage privileges"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Can Restart permission allows users to start a cluster and attach to it. Can Manage is broader."
  },
  {
    "id": 133,
    "text": "For a streaming job requiring auto-recovery and minimal cost, which cluster configuration is optimal?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "All-purpose cluster, Limited retries"
      },
      {
        "letter": "B",
        "text": "Job cluster, No retries, Max 0"
      },
      {
        "letter": "C",
        "text": "Driver-only cluster"
      },
      {
        "letter": "D",
        "text": "New Job Cluster, Unlimited retries, Max 1"
      },
      {
        "letter": "E",
        "text": "Shared cluster pool"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Job clusters with unlimited retries and max concurrency of 1 ensure recovery while minimizing costs through auto-shutdown."
  },
  {
    "id": 134,
    "text": "A sensor sends alerts when temperature exceeds 120°F. What condition must be true if an alert triggers for 3 consecutive minutes?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Temperature exceeded 120 once"
      },
      {
        "letter": "B",
        "text": "At least one sensor consistently exceeded threshold"
      },
      {
        "letter": "C",
        "text": "All sensors exceeded threshold"
      },
      {
        "letter": "D",
        "text": "Average temperature exceeded 120"
      },
      {
        "letter": "E",
        "text": "Average temp for at least one sensor exceeded 120 continuously"
      }
    ],
    "correctAnswer": "E",
    "explanation": "For 3 consecutive minutes of alerts, that sensor's average temp must have exceeded threshold throughout that period."
  },
  {
    "id": 135,
    "text": "A junior developer's Databricks Repos branch is missing code changes. Which approach restores the branch?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Delete and recreate branch"
      },
      {
        "letter": "B",
        "text": "Pull latest changes and select the branch"
      },
      {
        "letter": "C",
        "text": "Reset remote"
      },
      {
        "letter": "D",
        "text": "Commit locally"
      },
      {
        "letter": "E",
        "text": "Manual file restore"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Pulling from the remote Git repository updates local branches to match the remote state."
  },
  {
    "id": 136,
    "text": "How does using secrets to pass credentials for external database connections behave in logs?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Credentials displayed in logs"
      },
      {
        "letter": "B",
        "text": "Errors in logs"
      },
      {
        "letter": "C",
        "text": "Connection succeeds, password prints as REDACTED"
      },
      {
        "letter": "D",
        "text": "Connection fails"
      },
      {
        "letter": "E",
        "text": "Connection succeeds, value printed as REDACTED in logs"
      }
    ],
    "correctAnswer": "E",
    "explanation": "dbutils.secrets automatically redacts secret values in logs while allowing successful database connections."
  },
  {
    "id": 137,
    "text": "Incremental MLflow predictions are saved to Delta daily for comparison with production. How to minimize storage costs?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Append mode with saveAsTable"
      },
      {
        "letter": "B",
        "text": "Overwrite mode"
      },
      {
        "letter": "C",
        "text": "Parquet format"
      },
      {
        "letter": "D",
        "text": "CSV format"
      },
      {
        "letter": "E",
        "text": "Copy to external storage"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Append mode preserves history for comparison while avoiding storage duplication from overwrites."
  },
  {
    "id": 138,
    "text": "Hourly Parquet batches are loaded into a table with nightly deduplication. Which statement about duplicates is correct?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No duplicates across batches"
      },
      {
        "letter": "B",
        "text": "Unique within batch; may duplicate in target table until dedup runs"
      },
      {
        "letter": "C",
        "text": "Dedup prevents all duplicates"
      },
      {
        "letter": "D",
        "text": "Manual dedup required"
      },
      {
        "letter": "E",
        "text": "No target table duplicates"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Each hourly batch may have unique rows, but the same row could appear in multiple batches until nightly dedup runs."
  },
  {
    "id": 139,
    "text": "A notebook uses Python and SQL to analyze African sales. When registering a view of African sales, which is correct?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Pandas DataFrame only"
      },
      {
        "letter": "B",
        "text": "SQL table only"
      },
      {
        "letter": "C",
        "text": "SQL registered view only"
      },
      {
        "letter": "D",
        "text": "Python DataFrame only"
      },
      {
        "letter": "E",
        "text": "countries_af is a Python list variable, registered as table via createOrReplaceTempView"
      }
    ],
    "correctAnswer": "E",
    "explanation": "Python variables and DataFrames can be registered as temp views, accessible to SQL within the same notebook session."
  },
  {
    "id": 140,
    "text": "A Delta table is partitioned by date. To identify files containing latitude > 66.3, which approach is fastest?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Scan all files"
      },
      {
        "letter": "B",
        "text": "Filter by date only"
      },
      {
        "letter": "C",
        "text": "Table statistics"
      },
      {
        "letter": "D",
        "text": "Delta log scanned for min/max"
      },
      {
        "letter": "E",
        "text": "Parquet file inspection"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Delta tracks column min/max statistics in transaction logs, enabling file skipping without scanning actual data."
  },
  {
    "id": 141,
    "text": "SQL queries on a dedicated SQL endpoint show high latency. What is the recommended fix?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Optimize queries only"
      },
      {
        "letter": "B",
        "text": "Add indexes"
      },
      {
        "letter": "C",
        "text": "Compression settings"
      },
      {
        "letter": "D",
        "text": "Increase cluster size"
      },
      {
        "letter": "E",
        "text": "Reduce data size"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Latency on SQL endpoints is typically resolved by scaling up compute resources (warehouse size/tier)."
  },
  {
    "id": 142,
    "text": "External Parquet tables created before migration do not show newly appended rows. What is the solution?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Recreate tables"
      },
      {
        "letter": "B",
        "text": "Convert to Delta format"
      },
      {
        "letter": "C",
        "text": "Add partitions"
      },
      {
        "letter": "D",
        "text": "Reindex"
      },
      {
        "letter": "E",
        "text": "Increase timeout"
      }
    ],
    "correctAnswer": "B",
    "explanation": "External Parquet tables require full scan; Delta enables incremental updates and schema evolution without scanning all files."
  },
  {
    "id": 143,
    "text": "An alert should trigger if an ELT job hasn't run in more than 1 hour. Which condition does this require?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Run time > 1 hour"
      },
      {
        "letter": "B",
        "text": "Alert on query value > 60 (in minutes)"
      },
      {
        "letter": "C",
        "text": "Skip alerts"
      },
      {
        "letter": "D",
        "text": "Monitor error logs only"
      },
      {
        "letter": "E",
        "text": "No condition available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Query the last_run timestamp and alert if (current_time - last_run) > 60 minutes."
  },
  {
    "id": 144,
    "text": "Which workload typically uses Bronze tables as the source?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Report generation"
      },
      {
        "letter": "B",
        "text": "Enrichment jobs parsing timestamps and enhancing data"
      },
      {
        "letter": "C",
        "text": "BI dashboards"
      },
      {
        "letter": "D",
        "text": "Final aggregations"
      },
      {
        "letter": "E",
        "text": "Archive only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Enrichment jobs consume Bronze raw data to add context, validate, and prepare Silver-layer tables."
  },
  {
    "id": 145,
    "text": "How should stream-stream joins be configured for correctness?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No special configuration"
      },
      {
        "letter": "B",
        "text": "Watermarks on both streams to handle out-of-order data"
      },
      {
        "letter": "C",
        "text": "Cartesian product"
      },
      {
        "letter": "D",
        "text": "State timeout only"
      },
      {
        "letter": "E",
        "text": "Always append mode"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Watermarks ensure late-arriving data is matched correctly; without them, events may be lost or incorrectly matched."
  },
  {
    "id": 146,
    "text": "Which scenario requires repartitioning data in Spark?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Always for performance"
      },
      {
        "letter": "B",
        "text": "Data skew detected in stages causing slow tasks"
      },
      {
        "letter": "C",
        "text": "Never needed"
      },
      {
        "letter": "D",
        "text": "Compression optimization only"
      },
      {
        "letter": "E",
        "text": "Index creation"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Repartitioning addresses data skew where some partitions are much larger, causing slow stages."
  },
  {
    "id": 147,
    "text": "What does foreachBatch enable in streaming applications?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Batch-level operations"
      },
      {
        "letter": "B",
        "text": "Micro-batch-level custom processing and external system writes"
      },
      {
        "letter": "C",
        "text": "Continuous processing only"
      },
      {
        "letter": "D",
        "text": "In-memory caching"
      },
      {
        "letter": "E",
        "text": "Compression"
      }
    ],
    "correctAnswer": "B",
    "explanation": "foreachBatch provides access to each micro-batch as a DataFrame, enabling batch-level deduplication, joins, and external writes."
  },
  {
    "id": 148,
    "text": "How do you implement stream-static joins to enrich streaming data?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Cartesian join"
      },
      {
        "letter": "B",
        "text": "JOIN streaming df with static table on key column"
      },
      {
        "letter": "C",
        "text": "Manual loops"
      },
      {
        "letter": "D",
        "text": "Not supported"
      },
      {
        "letter": "E",
        "text": "Append only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Stream-static joins match each streaming record against the static table, broadcasting the latter for efficiency."
  },
  {
    "id": 149,
    "text": "Which output mode drops older state in streaming applications?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Append mode"
      },
      {
        "letter": "B",
        "text": "Complete mode"
      },
      {
        "letter": "C",
        "text": "Update mode"
      },
      {
        "letter": "D",
        "text": "Append only keeps all"
      },
      {
        "letter": "E",
        "text": "None support state management"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Complete mode recomputes and writes the entire result set. For stateful operations, state timeout clears old entries."
  },
  {
    "id": 150,
    "text": "What is the purpose of checkpoint locations in Spark Structured Streaming?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Backup only"
      },
      {
        "letter": "B",
        "text": "Track state and offsets for recovery without reprocessing"
      },
      {
        "letter": "C",
        "text": "Archive data"
      },
      {
        "letter": "D",
        "text": "Not needed"
      },
      {
        "letter": "E",
        "text": "Logging only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Checkpoints store offsets and state, enabling exactly-once semantics and recovery from failures."
  },
  {
    "id": 151,
    "text": "How should you configure streaming triggers for low-latency requirements?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No triggers"
      },
      {
        "letter": "B",
        "text": "trigger(once=True)"
      },
      {
        "letter": "C",
        "text": "trigger(processingTime=\"1 second\")"
      },
      {
        "letter": "D",
        "text": "trigger(availableNow=True)"
      },
      {
        "letter": "E",
        "text": "Default triggers only"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Low-latency requires aggressive triggers like processingTime=\"1 second\" to micro-batch frequently."
  },
  {
    "id": 152,
    "text": "Which Spark API should be used for complex row-by-row transformations?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "SQL only"
      },
      {
        "letter": "B",
        "text": "RDD API for maximum control"
      },
      {
        "letter": "C",
        "text": "DataFrame API preferred; RDD if needed"
      },
      {
        "letter": "D",
        "text": "No API available"
      },
      {
        "letter": "E",
        "text": "Pandas UDFs only"
      }
    ],
    "correctAnswer": "C",
    "explanation": "DataFrame API is preferred for performance (Catalyst optimization). RDD is used when fine-grained control is necessary."
  },
  {
    "id": 153,
    "text": "How does the Spark Catalyst optimizer improve query performance?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Adds indexes"
      },
      {
        "letter": "B",
        "text": "Rewrites queries to push filters early, combine operations"
      },
      {
        "letter": "C",
        "text": "Manual tuning only"
      },
      {
        "letter": "D",
        "text": "No optimization"
      },
      {
        "letter": "E",
        "text": "Partitioning only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Catalyst analyzes and rewrites queries to push predicates down, combine operations, and choose optimal execution plans."
  },
  {
    "id": 154,
    "text": "When should you use BroadcastHashJoin in Spark?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Always"
      },
      {
        "letter": "B",
        "text": "When one table is small enough to fit in executor memory"
      },
      {
        "letter": "C",
        "text": "Never"
      },
      {
        "letter": "D",
        "text": "Large tables only"
      },
      {
        "letter": "E",
        "text": "No broadcast"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Broadcasting small tables to executors reduces shuffle overhead, ideal when one side fits in memory."
  },
  {
    "id": 155,
    "text": "How does Data Skew impact Spark performance?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No impact"
      },
      {
        "letter": "B",
        "text": "Some tasks get disproportionate data causing slow stages"
      },
      {
        "letter": "C",
        "text": "Improves speed"
      },
      {
        "letter": "D",
        "text": "Only affects storage"
      },
      {
        "letter": "E",
        "text": "No correlation"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Skewed partitions cause stragglers where some executors process much more data, bottlenecking the entire stage."
  },
  {
    "id": 156,
    "text": "Which technique alleviates data skew in JOIN operations?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Salting keys to distribute skewed values across partitions"
      },
      {
        "letter": "B",
        "text": "Ignore skew"
      },
      {
        "letter": "C",
        "text": "Reduce join size only"
      },
      {
        "letter": "D",
        "text": "No solution"
      },
      {
        "letter": "E",
        "text": "Manual rebalancing"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Salting adds random prefixes to skewed keys, spreading them across partitions to balance load."
  },
  {
    "id": 157,
    "text": "How do you identify GC (Garbage Collection) bottlenecks in Spark jobs?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Monitor driver heap only"
      },
      {
        "letter": "B",
        "text": "Check Spark UI executor timeline showing long GC pauses"
      },
      {
        "letter": "C",
        "text": "No GC impact"
      },
      {
        "letter": "D",
        "text": "Manual inspection"
      },
      {
        "letter": "E",
        "text": "No Spark UI available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Spark UI displays GC time per executor; excessive GC indicates memory pressure and inefficient caching."
  },
  {
    "id": 158,
    "text": "Which scenario is best optimized by increasing executor memory?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Slow network"
      },
      {
        "letter": "B",
        "text": "OOM errors and excessive GC indicating insufficient memory"
      },
      {
        "letter": "C",
        "text": "Faster disks needed"
      },
      {
        "letter": "D",
        "text": "No improvement"
      },
      {
        "letter": "E",
        "text": "CPU limited"
      }
    ],
    "correctAnswer": "B",
    "explanation": "OOM and high GC indicate insufficient executor memory; increasing it reduces GC and enables larger shuffles."
  },
  {
    "id": 159,
    "text": "How does bucketing improve performance in Spark SQL?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Reduces storage"
      },
      {
        "letter": "B",
        "text": "Pre-sorts data by bucket key, avoiding shuffle on subsequent same-key operations"
      },
      {
        "letter": "C",
        "text": "Network optimization"
      },
      {
        "letter": "D",
        "text": "No benefit"
      },
      {
        "letter": "E",
        "text": "Partitioning only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Bucketed tables have data pre-distributed by key, eliminating shuffle for joins and aggregations on that key."
  },
  {
    "id": 160,
    "text": "Which aggregate function allows custom logic in Spark?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "SUM, COUNT only"
      },
      {
        "letter": "B",
        "text": "User Defined Aggregate Functions (UDAF)"
      },
      {
        "letter": "C",
        "text": "No custom aggregates"
      },
      {
        "letter": "D",
        "text": "Hardcoded functions only"
      },
      {
        "letter": "E",
        "text": "External tools only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "UDAFs (Typed Aggregate Functions) enable custom aggregation logic with custom buffer and merge operations."
  },
  {
    "id": 242,
    "text": "How do you handle late-arriving data in streaming pipelines?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Discard it"
      },
      {
        "letter": "B",
        "text": "Use watermarks and allowed lateness to match data with correct time windows"
      },
      {
        "letter": "C",
        "text": "Manual processing"
      },
      {
        "letter": "D",
        "text": "Not possible"
      },
      {
        "letter": "E",
        "text": "No watermarks"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Watermarks and allowed lateness windows enable correct aggregation of out-of-order events."
  },
  {
    "id": 243,
    "text": "Which Spark operation provides best parallelism for large-scale aggregations?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Collect all data"
      },
      {
        "letter": "B",
        "text": "RDD groupByKey"
      },
      {
        "letter": "C",
        "text": "DataFrame groupBy with distributed shuffle"
      },
      {
        "letter": "D",
        "text": "No parallelism available"
      },
      {
        "letter": "E",
        "text": "Serial processing"
      }
    ],
    "correctAnswer": "C",
    "explanation": "DataFrame groupBy distributes aggregations across executors; RDD groupByKey can cause skew."
  },
  {
    "id": 252,
    "text": "How does broadcast join improve performance in Spark?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No improvement"
      },
      {
        "letter": "B",
        "text": "Small table replicated to all executors avoiding network shuffle"
      },
      {
        "letter": "C",
        "text": "Slower queries"
      },
      {
        "letter": "D",
        "text": "Not supported"
      },
      {
        "letter": "E",
        "text": "Manual optimization"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Broadcast join replicates small tables to executors, eliminating shuffle overhead."
  },
  {
    "id": 253,
    "text": "When should you use coalesce() instead of repartition()?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Never"
      },
      {
        "letter": "B",
        "text": "Reducing partitions without shuffle (within same node)"
      },
      {
        "letter": "C",
        "text": "Increasing partitions"
      },
      {
        "letter": "D",
        "text": "No difference"
      },
      {
        "letter": "E",
        "text": "Always use repartition"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Coalesce reduces partitions without shuffle; repartition (with shuffle) for increasing or general rebalancing."
  },
  {
    "id": 260,
    "text": "How should you handle OutOfMemory (OOM) errors in Spark?",
    "domain": "Domain 1: Data Processing",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Ignore them"
      },
      {
        "letter": "B",
        "text": "Increase executor memory, reduce shuffle size, optimize caching"
      },
      {
        "letter": "C",
        "text": "Reduce data"
      },
      {
        "letter": "D",
        "text": "No solution"
      },
      {
        "letter": "E",
        "text": "Manual fixing"
      }
    ],
    "correctAnswer": "B",
    "explanation": "OOM is addressed by increasing executor resources, reducing in-memory operations, and optimizing data flow."
  },
  {
    "id": 161,
    "text": "Which tasks can be automated using Databricks CLI?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "UI design only"
      },
      {
        "letter": "B",
        "text": "Submitting and monitoring jobs, managing resources"
      },
      {
        "letter": "C",
        "text": "Notebooks only"
      },
      {
        "letter": "D",
        "text": "No automation available"
      },
      {
        "letter": "E",
        "text": "Manual tasks only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The Databricks CLI enables job submission, monitoring, workspace resource management, and secrets handling."
  },
  {
    "id": 162,
    "text": "How does Change Data Feed (CDF) enable tracking downstream changes?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Manual tracking"
      },
      {
        "letter": "B",
        "text": "Logs INSERT, UPDATE, DELETE operations for incremental sync"
      },
      {
        "letter": "C",
        "text": "Not supported"
      },
      {
        "letter": "D",
        "text": "Full reload only"
      },
      {
        "letter": "E",
        "text": "No tracking"
      }
    ],
    "correctAnswer": "B",
    "explanation": "CDF captures change type, timestamp, and values, allowing incremental synchronization of downstream systems."
  },
  {
    "id": 163,
    "text": "What is the mandatory condition for joining two streaming dataframes?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Same schema only"
      },
      {
        "letter": "B",
        "text": "Watermarks on both streams"
      },
      {
        "letter": "C",
        "text": "Same source"
      },
      {
        "letter": "D",
        "text": "No condition"
      },
      {
        "letter": "E",
        "text": "Append mode only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Watermarks are mandatory for stream-stream joins to match events within time windows and handle out-of-order data."
  },
  {
    "id": 164,
    "text": "How do you validate a streaming job's health in Databricks?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Manual inspection"
      },
      {
        "letter": "B",
        "text": "StreamingQueryListener API to monitor query state and exceptions"
      },
      {
        "letter": "C",
        "text": "No monitoring"
      },
      {
        "letter": "D",
        "text": "Logs only"
      },
      {
        "letter": "E",
        "text": "No API available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "StreamingQueryListener programmatically monitors status, exception, and progress for production health checks."
  },
  {
    "id": 165,
    "text": "What is the purpose of ZORDER with OPTIMIZE in Delta Lake?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Compression"
      },
      {
        "letter": "B",
        "text": "Reorder files by column values for improved data skipping"
      },
      {
        "letter": "C",
        "text": "No benefit"
      },
      {
        "letter": "D",
        "text": "Index creation"
      },
      {
        "letter": "E",
        "text": "Sorting only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "ZORDER organizes data along a Z-order curve, grouping rows with similar column values for faster range filtering."
  },
  {
    "id": 166,
    "text": "How does the Databricks SQL Warehouse differ from all-purpose clusters?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No difference"
      },
      {
        "letter": "B",
        "text": "SQL Warehouse has serverless compute, query execution focus, photon acceleration"
      },
      {
        "letter": "C",
        "text": "Same price"
      },
      {
        "letter": "D",
        "text": "Clusters are better"
      },
      {
        "letter": "E",
        "text": "No query support"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SQL Warehouses provide serverless compute with automatic scaling, Photon acceleration, and SQL-optimized execution."
  },
  {
    "id": 167,
    "text": "When should you use Databricks REST API instead of the CLI?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Never"
      },
      {
        "letter": "B",
        "text": "Programmatic automation, CI/CD pipelines, custom integrations"
      },
      {
        "letter": "C",
        "text": "CLI always better"
      },
      {
        "letter": "D",
        "text": "No difference"
      },
      {
        "letter": "E",
        "text": "Manual only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "REST API integrates into applications and CI/CD pipelines, while CLI is for command-line scripting."
  },
  {
    "id": 168,
    "text": "How do you query historical Delta table versions?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Cannot query history"
      },
      {
        "letter": "B",
        "text": "SELECT * FROM table VERSION AS OF version_num or TIMESTAMP AS OF timestamp"
      },
      {
        "letter": "C",
        "text": "New table required"
      },
      {
        "letter": "D",
        "text": "Manual restore"
      },
      {
        "letter": "E",
        "text": "No API available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "AS OF VERSION or AS OF TIMESTAMP syntax retrieves data from specific points in history."
  },
  {
    "id": 169,
    "text": "What is the Photon engine in Databricks?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Cluster management"
      },
      {
        "letter": "B",
        "text": "C++ vectorized query engine accelerating SQL on CPU"
      },
      {
        "letter": "C",
        "text": "Storage format"
      },
      {
        "letter": "D",
        "text": "Network layer"
      },
      {
        "letter": "E",
        "text": "Not available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Photon is a native C++ execution engine for SQL queries, providing 2-3x speedup over standard Spark SQL."
  },
  {
    "id": 170,
    "text": "How do you enable Lakehouse Federation in Databricks?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not available"
      },
      {
        "letter": "B",
        "text": "Configure Unity Catalog to query external data warehouses directly"
      },
      {
        "letter": "C",
        "text": "Copy data only"
      },
      {
        "letter": "D",
        "text": "Manual access"
      },
      {
        "letter": "E",
        "text": "No federation support"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Lakehouse Federation allows Unity Catalog to reference and query external databases without copying data."
  },
  {
    "id": 171,
    "text": "What does the Databricks Lineage API provide?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Storage information only"
      },
      {
        "letter": "B",
        "text": "Upstream and downstream data dependencies with impact analysis"
      },
      {
        "letter": "C",
        "text": "No lineage"
      },
      {
        "letter": "D",
        "text": "Manual tracking"
      },
      {
        "letter": "E",
        "text": "Cluster info only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Lineage API shows how data flows through pipelines, enabling impact analysis and root cause investigation."
  },
  {
    "id": 172,
    "text": "How do you schedule recurring jobs in Databricks?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Manual execution only"
      },
      {
        "letter": "B",
        "text": "Cron schedules or timezone-aware timing"
      },
      {
        "letter": "C",
        "text": "Not supported"
      },
      {
        "letter": "D",
        "text": "External schedulers only"
      },
      {
        "letter": "E",
        "text": "One-time only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Jobs support cron expressions and timezone-aware schedules for recurring automated execution."
  },
  {
    "id": 173,
    "text": "Which Databricks service provides serverless SQL endpoint execution?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "All-purpose clusters"
      },
      {
        "letter": "B",
        "text": "SQL Warehouses with elastic scaling"
      },
      {
        "letter": "C",
        "text": "Driver only"
      },
      {
        "letter": "D",
        "text": "Spot instances"
      },
      {
        "letter": "E",
        "text": "No serverless option"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks SQL Warehouses are fully serverless, scaling elastically based on query load."
  },
  {
    "id": 174,
    "text": "How do you connect BI tools like Tableau to Databricks?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Direct file access"
      },
      {
        "letter": "B",
        "text": "JDBC/ODBC connectors via SQL Warehouse"
      },
      {
        "letter": "C",
        "text": "Not supported"
      },
      {
        "letter": "D",
        "text": "Export data only"
      },
      {
        "letter": "E",
        "text": "Manual queries"
      }
    ],
    "correctAnswer": "B",
    "explanation": "BI tools connect via JDBC/ODBC drivers provided by SQL Warehouses, enabling live dashboards."
  },
  {
    "id": 175,
    "text": "What is the advantage of using Databricks SQL endpoints for BI?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No advantage"
      },
      {
        "letter": "B",
        "text": "Optimized for SQL queries, Photon acceleration, automatic scaling"
      },
      {
        "letter": "C",
        "text": "Slower queries"
      },
      {
        "letter": "D",
        "text": "Manual scaling"
      },
      {
        "letter": "E",
        "text": "CPU limited"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SQL endpoints provide SQL-optimized compute, Photon acceleration, and automatic scaling for BI workloads."
  },
  {
    "id": 176,
    "text": "How can you export Databricks job logs for auditing?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not possible"
      },
      {
        "letter": "B",
        "text": "Export via UI or use Logs API for programmatic access"
      },
      {
        "letter": "C",
        "text": "Manual copy only"
      },
      {
        "letter": "D",
        "text": "Logs stored only in workspace"
      },
      {
        "letter": "E",
        "text": "No audit trail"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks provides job run logs via UI download and Logs API for integration with audit systems."
  },
  {
    "id": 177,
    "text": "Which Databricks feature enables cross-workspace collaboration?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not supported"
      },
      {
        "letter": "B",
        "text": "Databricks Shared Queries and Delta Sharing"
      },
      {
        "letter": "C",
        "text": "File transfer only"
      },
      {
        "letter": "D",
        "text": "Manual coordination"
      },
      {
        "letter": "E",
        "text": "No collaboration"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Shared Queries and Delta Sharing enable secure cross-workspace data and query sharing."
  },
  {
    "id": 178,
    "text": "How does Databricks support machine learning model serving?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not supported"
      },
      {
        "letter": "B",
        "text": "Model Registry for versioning, serving endpoints for inference"
      },
      {
        "letter": "C",
        "text": "Manual deployment"
      },
      {
        "letter": "D",
        "text": "Batch only"
      },
      {
        "letter": "E",
        "text": "No serving capability"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Model Registry tracks versions; serving endpoints deploy models with automatic scaling and A/B testing."
  },
  {
    "id": 179,
    "text": "What is the Databricks Marketplace?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Code storage"
      },
      {
        "letter": "B",
        "text": "Platform for sharing and discovering datasets, models, and applications"
      },
      {
        "letter": "C",
        "text": "User management"
      },
      {
        "letter": "D",
        "text": "No marketplace"
      },
      {
        "letter": "E",
        "text": "File sharing only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Marketplace enables partners and vendors to publish datasets, models, and applications for consumption."
  },
  {
    "id": 180,
    "text": "How do you debug Spark jobs using the Databricks Spark UI?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not available"
      },
      {
        "letter": "B",
        "text": "Monitor tasks, stages, shuffle metrics, GC time"
      },
      {
        "letter": "C",
        "text": "Logs only"
      },
      {
        "letter": "D",
        "text": "Manual inspection"
      },
      {
        "letter": "E",
        "text": "No debugging"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Spark UI displays task execution, stage timing, shuffle statistics, and executor metrics for performance debugging."
  },
  {
    "id": 244,
    "text": "How do you integrate external systems with Databricks using webhooks?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not possible"
      },
      {
        "letter": "B",
        "text": "Configure webhook endpoints to trigger jobs or receive notifications"
      },
      {
        "letter": "C",
        "text": "Manual integration"
      },
      {
        "letter": "D",
        "text": "No webhook support"
      },
      {
        "letter": "E",
        "text": "File-based only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks Jobs can be triggered via webhooks, enabling integration with external event systems."
  },
  {
    "id": 245,
    "text": "What is the benefit of using a metastore in Databricks?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Storage format"
      },
      {
        "letter": "B",
        "text": "Centralized metadata management with multi-workspace access"
      },
      {
        "letter": "C",
        "text": "Data storage"
      },
      {
        "letter": "D",
        "text": "No metastore"
      },
      {
        "letter": "E",
        "text": "Cluster config only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks metastore (part of Unity Catalog) provides centralized metadata governance across workspaces."
  },
  {
    "id": 254,
    "text": "How do you use Databricks Notebooks in production pipelines?",
    "domain": "Domain 2: Databricks Tooling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not recommended"
      },
      {
        "letter": "B",
        "text": "Execute via Jobs API with parameters, parameterized cells"
      },
      {
        "letter": "C",
        "text": "Manual execution"
      },
      {
        "letter": "D",
        "text": "No production use"
      },
      {
        "letter": "E",
        "text": "UI clicks only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks Notebooks are executed via Jobs with parameters for production automation."
  },
  {
    "id": 181,
    "text": "Which workload uses Bronze tables as the source for processing?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Reporting only"
      },
      {
        "letter": "B",
        "text": "Enrichment: parsing, standardizing, joining Bronze data to create Silver"
      },
      {
        "letter": "C",
        "text": "Final aggregates"
      },
      {
        "letter": "D",
        "text": "Archives"
      },
      {
        "letter": "E",
        "text": "No workload"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Enrichment jobs consume raw Bronze data, validate, standardize, and join to create clean Silver tables."
  },
  {
    "id": 182,
    "text": "How do you horizontally combine data from multiple sources?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "UNION"
      },
      {
        "letter": "B",
        "text": "INNER JOIN on shared keys"
      },
      {
        "letter": "C",
        "text": "APPEND"
      },
      {
        "letter": "D",
        "text": "No combination"
      },
      {
        "letter": "E",
        "text": "Manual merge"
      }
    ],
    "correctAnswer": "B",
    "explanation": "JOIN combines columns from multiple tables horizontally by matching rows based on keys."
  },
  {
    "id": 183,
    "text": "What is the primary purpose of the Silver layer in Medallion Architecture?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Raw storage"
      },
      {
        "letter": "B",
        "text": "Cleanse, enrich, and join Bronze data for downstream consumption"
      },
      {
        "letter": "C",
        "text": "Final reporting"
      },
      {
        "letter": "D",
        "text": "Archival"
      },
      {
        "letter": "E",
        "text": "No purpose"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Silver tables store cleaned, standardized, deduplicated data ready for analytics and business processes."
  },
  {
    "id": 184,
    "text": "When should you implement slowly changing dimensions (SCD) Type 2?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Never"
      },
      {
        "letter": "B",
        "text": "To maintain complete historical record with effective/expiration dates"
      },
      {
        "letter": "C",
        "text": "Always"
      },
      {
        "letter": "D",
        "text": "Storage optimization"
      },
      {
        "letter": "E",
        "text": "No history needed"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SCD Type 2 preserves all historical changes as new rows with temporal markers for full audit trails."
  },
  {
    "id": 185,
    "text": "Which fact table design is appropriate for additive measures only?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No design available"
      },
      {
        "letter": "B",
        "text": "Star schema with shared dimensions"
      },
      {
        "letter": "C",
        "text": "Snowflake schema"
      },
      {
        "letter": "D",
        "text": "Denormalized table"
      },
      {
        "letter": "E",
        "text": "No measures"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Star schema works best for additive facts and shared dimensions, simplifying queries and aggregations."
  },
  {
    "id": 186,
    "text": "How do semi-additive measures (like account balance) require different handling?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Additive like normal"
      },
      {
        "letter": "B",
        "text": "Cannot aggregate across time without dimensions"
      },
      {
        "letter": "C",
        "text": "Divide measures"
      },
      {
        "letter": "D",
        "text": "No special handling"
      },
      {
        "letter": "E",
        "text": "Multiply only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Semi-additive measures require dimensional context (e.g., latest balance, not sum of balances over time)."
  },
  {
    "id": 187,
    "text": "When is a snowflake schema preferred over star schema?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Always"
      },
      {
        "letter": "B",
        "text": "Complex hierarchies with heavily normalized dimensions"
      },
      {
        "letter": "C",
        "text": "Simple schemas"
      },
      {
        "letter": "D",
        "text": "Never"
      },
      {
        "letter": "E",
        "text": "No preference"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Snowflake schema normalizes dimensions into multiple tables, reducing redundancy in complex hierarchies."
  },
  {
    "id": 188,
    "text": "How should temporal data be modeled in Delta Lake?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Single timestamp"
      },
      {
        "letter": "B",
        "text": "Effective_date and expiration_date for time-versioning"
      },
      {
        "letter": "C",
        "text": "No temporal support"
      },
      {
        "letter": "D",
        "text": "Manual versioning"
      },
      {
        "letter": "E",
        "text": "External timestamps"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Temporal modeling uses start/end date columns to track dimension validity periods."
  },
  {
    "id": 189,
    "text": "What is the benefit of denormalization in data warehouses?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Reduces storage"
      },
      {
        "letter": "B",
        "text": "Improves query performance by reducing joins"
      },
      {
        "letter": "C",
        "text": "Slower queries"
      },
      {
        "letter": "D",
        "text": "Complex updates"
      },
      {
        "letter": "E",
        "text": "No benefit"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Denormalization combines tables to reduce join complexity and improve BI query speed."
  },
  {
    "id": 190,
    "text": "How should you handle data relationships in Lakehouse schemas?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No relationships"
      },
      {
        "letter": "B",
        "text": "Define foreign keys and enforce referential integrity where possible"
      },
      {
        "letter": "C",
        "text": "Ignore relationships"
      },
      {
        "letter": "D",
        "text": "Manual enforcement"
      },
      {
        "letter": "E",
        "text": "Not supported"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Delta Lake supports constraints to enforce relationships and data quality at the table level."
  },
  {
    "id": 191,
    "text": "What is a bridge table in dimensional modeling?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Temporary storage"
      },
      {
        "letter": "B",
        "text": "Handles many-to-many relationships between facts and dimensions"
      },
      {
        "letter": "C",
        "text": "Fact table"
      },
      {
        "letter": "D",
        "text": "No purpose"
      },
      {
        "letter": "E",
        "text": "Joins only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Bridge tables enable many-to-many relationships by storing multiple dimension key combinations."
  },
  {
    "id": 192,
    "text": "When should you implement conformed dimensions?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Never"
      },
      {
        "letter": "B",
        "text": "To ensure consistency across multiple fact tables and business areas"
      },
      {
        "letter": "C",
        "text": "Always"
      },
      {
        "letter": "D",
        "text": "Storage optimization"
      },
      {
        "letter": "E",
        "text": "No consistency needed"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Conformed dimensions share the same definition across multiple facts, enabling consistent aggregations."
  },
  {
    "id": 193,
    "text": "How does the junk dimension pattern help data modeling?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Stores actual junk"
      },
      {
        "letter": "B",
        "text": "Combines low-cardinality flags into single dimension to reduce fact table bloat"
      },
      {
        "letter": "C",
        "text": "No benefit"
      },
      {
        "letter": "D",
        "text": "Increases storage"
      },
      {
        "letter": "E",
        "text": "Complicates queries"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Junk dimensions combine multiple low-cardinality boolean or categorical attributes into a single dimension table."
  },
  {
    "id": 194,
    "text": "When is a role-playing dimension used in data models?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Always"
      },
      {
        "letter": "B",
        "text": "When a single dimension serves multiple roles (e.g., order_date, ship_date)"
      },
      {
        "letter": "C",
        "text": "Never"
      },
      {
        "letter": "D",
        "text": "Storage purposes"
      },
      {
        "letter": "E",
        "text": "No roles"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Role-playing dimensions are referenced multiple times in a fact table with different semantic meanings."
  },
  {
    "id": 195,
    "text": "What is a heterogeneous dimension?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Single type"
      },
      {
        "letter": "B",
        "text": "Contains attributes from different logical entities"
      },
      {
        "letter": "C",
        "text": "Homogeneous"
      },
      {
        "letter": "D",
        "text": "No types"
      },
      {
        "letter": "E",
        "text": "Same attributes"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Heterogeneous dimensions combine attributes from different entities in a single table for convenience."
  },
  {
    "id": 196,
    "text": "How do you handle date dimensions for drill-down analysis?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Single date column"
      },
      {
        "letter": "B",
        "text": "Dimension table with year, month, week, day, holiday flags"
      },
      {
        "letter": "C",
        "text": "No analysis"
      },
      {
        "letter": "D",
        "text": "Manual breakdown"
      },
      {
        "letter": "E",
        "text": "No date support"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Date dimensions provide pre-calculated hierarchies for period comparisons and holiday handling."
  },
  {
    "id": 197,
    "text": "When should you use a factless fact table?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Never"
      },
      {
        "letter": "B",
        "text": "To track events or relationships with no numeric measures (e.g., student enrollments)"
      },
      {
        "letter": "C",
        "text": "Always"
      },
      {
        "letter": "D",
        "text": "Storage only"
      },
      {
        "letter": "E",
        "text": "No measures allowed"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Factless facts track events, coverage, or relationships where measures aren't relevant."
  },
  {
    "id": 198,
    "text": "What is the purpose of a transaction fact table?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Dimension storage"
      },
      {
        "letter": "B",
        "text": "Stores detailed business transactions at lowest granularity"
      },
      {
        "letter": "C",
        "text": "Aggregated data"
      },
      {
        "letter": "D",
        "text": "No transactions"
      },
      {
        "letter": "E",
        "text": "Summary only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Transaction fact tables capture individual business events (sales, clicks, etc.) at the most granular level."
  },
  {
    "id": 199,
    "text": "When should you implement periodic snapshots instead of transaction details?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Never"
      },
      {
        "letter": "B",
        "text": "For performance when detailed history is less important than current state"
      },
      {
        "letter": "C",
        "text": "Always"
      },
      {
        "letter": "D",
        "text": "Storage reduction only"
      },
      {
        "letter": "E",
        "text": "No snapshots"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Periodic snapshots (daily balances) reduce query complexity when detailed transactions aren't needed."
  },
  {
    "id": 200,
    "text": "How do you handle null dimensions in fact tables?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Store nulls"
      },
      {
        "letter": "B",
        "text": "Create Unknown/Not Applicable dimension rows"
      },
      {
        "letter": "C",
        "text": "No handling"
      },
      {
        "letter": "D",
        "text": "Skip rows"
      },
      {
        "letter": "E",
        "text": "External references"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Using placeholder dimension rows (e.g., \"Unknown\" with key -1) avoids nulls and maintains referential integrity."
  },
  {
    "id": 246,
    "text": "When should you implement a data vault approach?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Always"
      },
      {
        "letter": "B",
        "text": "Complex data lineage with multiple sources requiring full audit trail"
      },
      {
        "letter": "C",
        "text": "Never"
      },
      {
        "letter": "D",
        "text": "Not recommended"
      },
      {
        "letter": "E",
        "text": "Simple schemas only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Data Vault excels at capturing source-agnostic data with full historical lineage."
  },
  {
    "id": 247,
    "text": "How do you model many-to-many relationships efficiently?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Duplicate data"
      },
      {
        "letter": "B",
        "text": "Bridge table with surrogate keys"
      },
      {
        "letter": "C",
        "text": "Denormalize completely"
      },
      {
        "letter": "D",
        "text": "Cannot model"
      },
      {
        "letter": "E",
        "text": "Manual tracking"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Bridge tables using surrogate keys enable efficient many-to-many relationships without data duplication."
  },
  {
    "id": 255,
    "text": "What is the Slowly Changing Dimension (SCD) Type 3 pattern?",
    "domain": "Domain 3: Data Modeling",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No Type 3"
      },
      {
        "letter": "B",
        "text": "Preserves current and previous values with flag columns"
      },
      {
        "letter": "C",
        "text": "Only current values"
      },
      {
        "letter": "D",
        "text": "No previous values"
      },
      {
        "letter": "E",
        "text": "No variations"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SCD Type 3 stores previous and current values in separate columns for limited history."
  },
  {
    "id": 201,
    "text": "What is the primary purpose of Unity Catalog in security and governance?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Cluster management"
      },
      {
        "letter": "B",
        "text": "Row and column-level access control with fine-grained permissions"
      },
      {
        "letter": "C",
        "text": "Performance only"
      },
      {
        "letter": "D",
        "text": "No security"
      },
      {
        "letter": "E",
        "text": "Storage only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Unity Catalog provides centralized governance with row/column masks, row filters, and role-based access controls."
  },
  {
    "id": 202,
    "text": "How does Delta Sharing enable secure external data sharing?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Copies all data"
      },
      {
        "letter": "B",
        "text": "Standardized protocol for sharing selected tables without copying"
      },
      {
        "letter": "C",
        "text": "No sharing"
      },
      {
        "letter": "D",
        "text": "Manual transfers"
      },
      {
        "letter": "E",
        "text": "Full access grants"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Delta Sharing uses a REST protocol to grant time-limited, table-level access without moving data."
  },
  {
    "id": 203,
    "text": "What is a column-level masking policy in Unity Catalog?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No masking"
      },
      {
        "letter": "B",
        "text": "Replaces sensitive values with masked versions based on user permissions"
      },
      {
        "letter": "C",
        "text": "Encrypts columns"
      },
      {
        "letter": "D",
        "text": "No masking support"
      },
      {
        "letter": "E",
        "text": "Hides columns completely"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Column masks (e.g., \"XXX-XX-1234\" for SSN) dynamically replace values for users without unmasking privilege."
  },
  {
    "id": 204,
    "text": "How should PII be handled in compliance with GDPR?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Store plaintext"
      },
      {
        "letter": "B",
        "text": "Encrypt, minimize retention, enable deletion/masking, use DPA"
      },
      {
        "letter": "C",
        "text": "No protection"
      },
      {
        "letter": "D",
        "text": "Manual controls"
      },
      {
        "letter": "E",
        "text": "External systems only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "GDPR compliance requires encryption, minimal retention, right to deletion (via Unified Stats API), and masking."
  },
  {
    "id": 205,
    "text": "Which authentication method is recommended for service-to-service communication?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Passwords"
      },
      {
        "letter": "B",
        "text": "Service principals with OAuth 2.0 or mutual TLS"
      },
      {
        "letter": "C",
        "text": "No authentication"
      },
      {
        "letter": "D",
        "text": "Manual keys"
      },
      {
        "letter": "E",
        "text": "Hardcoded credentials"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Service principals with OAuth or mutual TLS provide secure, non-interactive authentication for automation."
  },
  {
    "id": 206,
    "text": "How do you implement least privilege access in Databricks?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Grant all permissions"
      },
      {
        "letter": "B",
        "text": "Start with no permissions, add only necessary permissions per role"
      },
      {
        "letter": "C",
        "text": "No privileges"
      },
      {
        "letter": "D",
        "text": "Manual verification"
      },
      {
        "letter": "E",
        "text": "One permission set for all"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Least privilege starts minimal and grants only necessary permissions, reducing attack surface."
  },
  {
    "id": 207,
    "text": "What is a row-level filter in Unity Catalog?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No filtering"
      },
      {
        "letter": "B",
        "text": "SQL predicate that restricts visible rows based on user attributes"
      },
      {
        "letter": "C",
        "text": "Encryption only"
      },
      {
        "letter": "D",
        "text": "Manual filtering"
      },
      {
        "letter": "E",
        "text": "Table-level only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Row filters dynamically filter query results based on user attributes (e.g., show only user_department = current_department)."
  },
  {
    "id": 208,
    "text": "How should secrets be managed for external API connections?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Hardcoded in notebooks"
      },
      {
        "letter": "B",
        "text": "Use Databricks Secrets API with backing secret scope"
      },
      {
        "letter": "C",
        "text": "Plain text files"
      },
      {
        "letter": "D",
        "text": "No secrets management"
      },
      {
        "letter": "E",
        "text": "Email distribution"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks Secrets API stores credentials in backing scopes (Azure KV, AWS Secrets Manager), redacting from logs."
  },
  {
    "id": 209,
    "text": "What encryption methods does Databricks support at rest?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No encryption"
      },
      {
        "letter": "B",
        "text": "ADLS encryption, S3 SSE, GCS encryption via cloud provider"
      },
      {
        "letter": "C",
        "text": "Custom encryption only"
      },
      {
        "letter": "D",
        "text": "Unencrypted"
      },
      {
        "letter": "E",
        "text": "Manual encryption"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks leverages cloud provider encryption (ADLS, S3 SSE, GCS) for data at rest."
  },
  {
    "id": 210,
    "text": "How should you audit data access in a governance framework?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No auditing"
      },
      {
        "letter": "B",
        "text": "Enable logging, use ABAC/RBAC, track access in audit logs"
      },
      {
        "letter": "C",
        "text": "Manual tracking"
      },
      {
        "letter": "D",
        "text": "Not possible"
      },
      {
        "letter": "E",
        "text": "No logs available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Audit logs capture who accessed what data, when, and how for compliance and forensics."
  },
  {
    "id": 211,
    "text": "What is the role of Data Lineage in governance?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Performance only"
      },
      {
        "letter": "B",
        "text": "Track data sources, transformations, and consumers for impact analysis"
      },
      {
        "letter": "C",
        "text": "No governance role"
      },
      {
        "letter": "D",
        "text": "Storage"
      },
      {
        "letter": "E",
        "text": "No lineage tracking"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Lineage enables understanding of data dependencies and impact of changes across pipelines."
  },
  {
    "id": 212,
    "text": "How do you handle secrets rotation in production Databricks environments?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Manual rotation"
      },
      {
        "letter": "B",
        "text": "Automate with cloud provider secret management and version tracking"
      },
      {
        "letter": "C",
        "text": "No rotation"
      },
      {
        "letter": "D",
        "text": "Hardcode new secrets"
      },
      {
        "letter": "E",
        "text": "Manual updates only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Automated secret rotation via AWS Secrets Manager or Azure Key Vault ensures fresh credentials without downtime."
  },
  {
    "id": 213,
    "text": "Which Databricks feature enables compliance with data residency requirements?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No compliance"
      },
      {
        "letter": "B",
        "text": "Workspace region selection and UC-enabled multi-region isolation"
      },
      {
        "letter": "C",
        "text": "Global access"
      },
      {
        "letter": "D",
        "text": "No regions"
      },
      {
        "letter": "E",
        "text": "Manual enforcement"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks workspace regions and UC enable compliance with data residency regulations."
  },
  {
    "id": 248,
    "text": "How do you implement compliance monitoring in Databricks?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No monitoring"
      },
      {
        "letter": "B",
        "text": "Audit logs, access tracking, policy enforcement"
      },
      {
        "letter": "C",
        "text": "Manual checks"
      },
      {
        "letter": "D",
        "text": "Not possible"
      },
      {
        "letter": "E",
        "text": "No logging"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Compliance monitoring uses audit logs, access controls, and policies to track usage and enforce regulations."
  },
  {
    "id": 249,
    "text": "What is table ACLs and when should they be used?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No ACLs"
      },
      {
        "letter": "B",
        "text": "Legacy access control; replaced by Unity Catalog for modern deployments"
      },
      {
        "letter": "C",
        "text": "Always use"
      },
      {
        "letter": "D",
        "text": "No replacement"
      },
      {
        "letter": "E",
        "text": "Not supported"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Table ACLs are deprecated; Unity Catalog provides superior fine-grained access control."
  },
  {
    "id": 256,
    "text": "How does tokenization help protect sensitive data in Databricks?",
    "domain": "Domain 4: Security & Governance",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No protection"
      },
      {
        "letter": "B",
        "text": "Replace sensitive values with non-sensitive tokens for display"
      },
      {
        "letter": "C",
        "text": "Encryption only"
      },
      {
        "letter": "D",
        "text": "Not available"
      },
      {
        "letter": "E",
        "text": "No alternative"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Tokenization replaces PII with non-reversible tokens, enabling safe analysis without exposing data."
  },
  {
    "id": 214,
    "text": "How do you monitor a streaming query's state programmatically?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not possible"
      },
      {
        "letter": "B",
        "text": "StreamingQueryListener API for status and exception handling"
      },
      {
        "letter": "C",
        "text": "Manual checks"
      },
      {
        "letter": "D",
        "text": "Logs only"
      },
      {
        "letter": "E",
        "text": "No API available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "StreamingQueryListener provides callbacks for query state changes, exceptions, and progress updates."
  },
  {
    "id": 215,
    "text": "What information does the Spark UI provide for debugging?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Job names only"
      },
      {
        "letter": "B",
        "text": "Task execution times, shuffle metrics, executor GC, data distribution"
      },
      {
        "letter": "C",
        "text": "No debugging"
      },
      {
        "letter": "D",
        "text": "Logs only"
      },
      {
        "letter": "E",
        "text": "Storage size"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Spark UI displays detailed stage, task, shuffle, and executor metrics for performance analysis."
  },
  {
    "id": 216,
    "text": "How should you track pipeline SLAs in production?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No tracking"
      },
      {
        "letter": "B",
        "text": "Monitor execution time, set alerts on timeout, log results"
      },
      {
        "letter": "C",
        "text": "Manual checks"
      },
      {
        "letter": "D",
        "text": "Not possible"
      },
      {
        "letter": "E",
        "text": "No SLAs"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SLA tracking requires monitoring duration, setting threshold alerts, and logging for historical trending."
  },
  {
    "id": 217,
    "text": "What does the Databricks Metrics API enable?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Only job names"
      },
      {
        "letter": "B",
        "text": "Programmatic monitoring of job execution, failures, and custom metrics"
      },
      {
        "letter": "C",
        "text": "No metrics"
      },
      {
        "letter": "D",
        "text": "Manual tracking"
      },
      {
        "letter": "E",
        "text": "No API available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Metrics API provides job runs, task status, execution times, and error information for integration."
  },
  {
    "id": 218,
    "text": "How should data quality metrics be monitored in pipelines?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not monitored"
      },
      {
        "letter": "B",
        "text": "Track null %, duplicates, row count anomalies, schema changes"
      },
      {
        "letter": "C",
        "text": "Manual checks"
      },
      {
        "letter": "D",
        "text": "No monitoring"
      },
      {
        "letter": "E",
        "text": "No metrics available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Production pipelines should continuously monitor data quality metrics with alerts on anomalies."
  },
  {
    "id": 219,
    "text": "What is the purpose of structured logging in data pipelines?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not necessary"
      },
      {
        "letter": "B",
        "text": "Enable machine-readable logs for alerting, filtering, and correlation"
      },
      {
        "letter": "C",
        "text": "Manual analysis"
      },
      {
        "letter": "D",
        "text": "No logging"
      },
      {
        "letter": "E",
        "text": "Text logs only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Structured logging (JSON/key-value) enables automatic parsing for alerts, dashboards, and root cause analysis."
  },
  {
    "id": 220,
    "text": "How do you correlate logs across distributed pipeline components?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Impossible"
      },
      {
        "letter": "B",
        "text": "Use trace IDs or correlation IDs in all log entries"
      },
      {
        "letter": "C",
        "text": "Manual matching"
      },
      {
        "letter": "D",
        "text": "No correlation"
      },
      {
        "letter": "E",
        "text": "Separate logs"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Trace IDs propagated across components enable following requests through entire pipeline."
  },
  {
    "id": 221,
    "text": "What metrics indicate resource exhaustion in Spark jobs?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Only CPU"
      },
      {
        "letter": "B",
        "text": "High GC, OOM errors, executor lost, task failures, slow stages"
      },
      {
        "letter": "C",
        "text": "No metrics"
      },
      {
        "letter": "D",
        "text": "Storage only"
      },
      {
        "letter": "E",
        "text": "Network only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "GC pauses, OOM, executor loss, and stage slowdown indicate resource pressure."
  },
  {
    "id": 222,
    "text": "How should you monitor data freshness SLAs?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Not tracked"
      },
      {
        "letter": "B",
        "text": "Query last update timestamp, alert if older than SLA threshold"
      },
      {
        "letter": "C",
        "text": "Manual checks"
      },
      {
        "letter": "D",
        "text": "No SLA"
      },
      {
        "letter": "E",
        "text": "No freshness metric"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Freshness SLAs require querying table last update times and alerting on stale data."
  },
  {
    "id": 223,
    "text": "What is end-to-end latency monitoring in streaming pipelines?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No monitoring"
      },
      {
        "letter": "B",
        "text": "Measure delay from source event to output, track P50/P95/P99"
      },
      {
        "letter": "C",
        "text": "Throughput only"
      },
      {
        "letter": "D",
        "text": "No latency metric"
      },
      {
        "letter": "E",
        "text": "Manual measurement"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Latency monitoring tracks event delay through pipeline using watermarks and timestamps."
  },
  {
    "id": 224,
    "text": "How do you detect anomalies in pipeline execution?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No detection"
      },
      {
        "letter": "B",
        "text": "Compare metrics against historical baselines, alert on deviations"
      },
      {
        "letter": "C",
        "text": "Manual inspection"
      },
      {
        "letter": "D",
        "text": "Not possible"
      },
      {
        "letter": "E",
        "text": "No anomalies"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Anomaly detection compares current execution to historical patterns, identifying unusual behavior."
  },
  {
    "id": 250,
    "text": "How do you track data quality degradation over time?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No tracking"
      },
      {
        "letter": "B",
        "text": "Store metrics with timestamps, visualize trends, alert on significant changes"
      },
      {
        "letter": "C",
        "text": "Manual inspection"
      },
      {
        "letter": "D",
        "text": "Not possible"
      },
      {
        "letter": "E",
        "text": "No metrics"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Quality metric trending enables detecting slow degradation and predictive alerting."
  },
  {
    "id": 251,
    "text": "What is a service level indicator (SLI) in data pipelines?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No indicators"
      },
      {
        "letter": "B",
        "text": "Measurable metric like latency, throughput, or accuracy"
      },
      {
        "letter": "C",
        "text": "Goals only"
      },
      {
        "letter": "D",
        "text": "Not defined"
      },
      {
        "letter": "E",
        "text": "No measurement"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SLIs are measurable metrics; SLOs set targets for those metrics."
  },
  {
    "id": 257,
    "text": "What does a distributed tracing system provide for data pipelines?",
    "domain": "Domain 5: Monitoring & Logging",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No tracing"
      },
      {
        "letter": "B",
        "text": "End-to-end visibility of requests across services with timing"
      },
      {
        "letter": "C",
        "text": "Single service"
      },
      {
        "letter": "D",
        "text": "No visibility"
      },
      {
        "letter": "E",
        "text": "Logs only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Distributed tracing shows request flow across microservices with latency attribution."
  },
  {
    "id": 225,
    "text": "Why should job clusters be preferred over interactive clusters in production?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No difference"
      },
      {
        "letter": "B",
        "text": "Spin up for specific workload, terminate automatically, reduce costs"
      },
      {
        "letter": "C",
        "text": "Slower execution"
      },
      {
        "letter": "D",
        "text": "No termination"
      },
      {
        "letter": "E",
        "text": "Manual cleanup"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Job clusters provide isolation and automatic resource cleanup, improving cost efficiency and reliability."
  },
  {
    "id": 226,
    "text": "What is the best practice for validating ETL pipelines before production?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No validation"
      },
      {
        "letter": "B",
        "text": "Unit tests with test data, integration tests, dry-runs with actual data"
      },
      {
        "letter": "C",
        "text": "Manual testing"
      },
      {
        "letter": "D",
        "text": "Skip testing"
      },
      {
        "letter": "E",
        "text": "Live testing only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Comprehensive testing includes unit tests, integration tests, and safe dry-runs before production deployment."
  },
  {
    "id": 227,
    "text": "What is the best method for implementing CI/CD for Databricks jobs?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No CI/CD"
      },
      {
        "letter": "B",
        "text": "REST API and CI/CD tools (GitHub Actions, GitLab CI) with Repos integration"
      },
      {
        "letter": "C",
        "text": "Manual deployment"
      },
      {
        "letter": "D",
        "text": "No automation"
      },
      {
        "letter": "E",
        "text": "UI deployment only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks Jobs API and Repos integration enable automated CI/CD pipelines for safe deployments."
  },
  {
    "id": 228,
    "text": "How should you handle rolling deployments in Databricks?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "All-at-once"
      },
      {
        "letter": "B",
        "text": "Update code in Repos, run A/B tests, gradually shift traffic between versions"
      },
      {
        "letter": "C",
        "text": "Manual processes"
      },
      {
        "letter": "D",
        "text": "Instant switch"
      },
      {
        "letter": "E",
        "text": "No gradual deployment"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Repos branches enable parallel version testing before full cutover, reducing production risk."
  },
  {
    "id": 229,
    "text": "What is an idempotent pipeline and why is it important?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No idempotency"
      },
      {
        "letter": "B",
        "text": "Produces same result on retries without duplication, essential for reliability"
      },
      {
        "letter": "C",
        "text": "Unreliable"
      },
      {
        "letter": "D",
        "text": "No retries"
      },
      {
        "letter": "E",
        "text": "Always fails"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Idempotency ensures safe retries; operations produce identical results regardless of execution count."
  },
  {
    "id": 230,
    "text": "How do you rollback a failed production deployment?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No rollback"
      },
      {
        "letter": "B",
        "text": "Revert Repos branch, restart jobs with previous code version"
      },
      {
        "letter": "C",
        "text": "Manual recovery"
      },
      {
        "letter": "D",
        "text": "Data reset only"
      },
      {
        "letter": "E",
        "text": "No versioning"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Git versioning via Repos enables quick rollback to previous code by switching branches."
  },
  {
    "id": 231,
    "text": "What testing strategy is recommended for data transformation logic?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No testing"
      },
      {
        "letter": "B",
        "text": "Unit tests on SQL/transformations, integration tests with realistic data"
      },
      {
        "letter": "C",
        "text": "Manual checks"
      },
      {
        "letter": "D",
        "text": "Skip tests"
      },
      {
        "letter": "E",
        "text": "Random testing"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SQL unit tests validate logic; integration tests with production-like data catch real-world issues."
  },
  {
    "id": 232,
    "text": "How should you test pipeline error handling?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No error testing"
      },
      {
        "letter": "B",
        "text": "Inject failures, verify recovery, test alerts and logging"
      },
      {
        "letter": "C",
        "text": "Manual checks"
      },
      {
        "letter": "D",
        "text": "Hope for best"
      },
      {
        "letter": "E",
        "text": "Ignore errors"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Chaos testing validates that pipelines fail gracefully with proper alerts and recovery."
  },
  {
    "id": 233,
    "text": "What is the purpose of canary deployments?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No purpose"
      },
      {
        "letter": "B",
        "text": "Deploy to small subset first, validate, then full rollout"
      },
      {
        "letter": "C",
        "text": "Direct production"
      },
      {
        "letter": "D",
        "text": "No gradual rollout"
      },
      {
        "letter": "E",
        "text": "Immediate deployment"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Canary deployments reduce risk by validating changes on a subset before full production rollout."
  },
  {
    "id": 234,
    "text": "How do you ensure reproducibility in data pipelines?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No reproducibility"
      },
      {
        "letter": "B",
        "text": "Version code, data, dependencies, and use deterministic logic"
      },
      {
        "letter": "C",
        "text": "Random seeds"
      },
      {
        "letter": "D",
        "text": "No versioning"
      },
      {
        "letter": "E",
        "text": "Manual tracking"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Reproducibility requires versioned code, fixed dependencies, and deterministic algorithms."
  },
  {
    "id": 235,
    "text": "When should you use feature flags in production pipelines?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Never"
      },
      {
        "letter": "B",
        "text": "Toggle features on/off without deployment for safe A/B testing"
      },
      {
        "letter": "C",
        "text": "Always"
      },
      {
        "letter": "D",
        "text": "Testing only"
      },
      {
        "letter": "E",
        "text": "No flags available"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Feature flags decouple deployment from release, enabling safe rollout and quick rollback."
  },
  {
    "id": 236,
    "text": "How should you validate data schema compatibility in deployments?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No validation"
      },
      {
        "letter": "B",
        "text": "Test schema evolution, backwards compatibility, downstream impact"
      },
      {
        "letter": "C",
        "text": "Manual checks"
      },
      {
        "letter": "D",
        "text": "Skip validation"
      },
      {
        "letter": "E",
        "text": "No testing"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Schema tests ensure new columns don't break downstream consumers and migrations work safely."
  },
  {
    "id": 237,
    "text": "What is a dry-run and when should it be used?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No dry-run"
      },
      {
        "letter": "B",
        "text": "Execute pipeline with test data to validate before production"
      },
      {
        "letter": "C",
        "text": "No testing"
      },
      {
        "letter": "D",
        "text": "Not useful"
      },
      {
        "letter": "E",
        "text": "Production only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Dry-runs execute pipelines against test data, validating without affecting production."
  },
  {
    "id": 238,
    "text": "How do you handle breaking changes in production pipelines?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Deploy immediately"
      },
      {
        "letter": "B",
        "text": "Plan migration, version API, deprecate gradually, test thoroughly"
      },
      {
        "letter": "C",
        "text": "Manual fixes"
      },
      {
        "letter": "D",
        "text": "Ignore impacts"
      },
      {
        "letter": "E",
        "text": "No versioning"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Breaking changes require planned migrations, versioning, deprecation periods, and extensive testing."
  },
  {
    "id": 239,
    "text": "What metrics should you track during deployment?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No metrics"
      },
      {
        "letter": "B",
        "text": "Error rates, latency, throughput, data quality before/after"
      },
      {
        "letter": "C",
        "text": "Manual observation"
      },
      {
        "letter": "D",
        "text": "Not important"
      },
      {
        "letter": "E",
        "text": "No tracking"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Deployment monitoring compares pre/post metrics to validate successful changeover."
  },
  {
    "id": 240,
    "text": "How should environment parity be maintained across dev/staging/prod?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "Different everywhere"
      },
      {
        "letter": "B",
        "text": "Use identical infrastructure, versions, and data patterns across stages"
      },
      {
        "letter": "C",
        "text": "Manual alignment"
      },
      {
        "letter": "D",
        "text": "No parity"
      },
      {
        "letter": "E",
        "text": "One environment only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Environment parity reduces \"works in dev, fails in prod\" issues by mirroring production setup in earlier stages."
  },
  {
    "id": 241,
    "text": "What is a blue-green deployment strategy in Databricks?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No strategy"
      },
      {
        "letter": "B",
        "text": "Two identical production environments, switch traffic when new version ready"
      },
      {
        "letter": "C",
        "text": "Single environment"
      },
      {
        "letter": "D",
        "text": "Manual switching"
      },
      {
        "letter": "E",
        "text": "No zero-downtime"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Blue-green deployments run two parallel environments, enabling instant rollback if issues occur."
  },
  {
    "id": 258,
    "text": "How do you perform load testing on Databricks pipelines?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No testing"
      },
      {
        "letter": "B",
        "text": "Test with representative data volume, measure scaling behavior"
      },
      {
        "letter": "C",
        "text": "Manual checks"
      },
      {
        "letter": "D",
        "text": "Not possible"
      },
      {
        "letter": "E",
        "text": "Ignore load"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Load testing validates that pipelines scale correctly and maintain SLAs under peak load."
  },
  {
    "id": 259,
    "text": "What is a regression test in the context of data pipelines?",
    "domain": "Domain 6: Testing & Deployment",
    "level": "professional",
    "options": [
      {
        "letter": "A",
        "text": "No regressions"
      },
      {
        "letter": "B",
        "text": "Verify that changes do not break existing functionality or outputs"
      },
      {
        "letter": "C",
        "text": "New features only"
      },
      {
        "letter": "D",
        "text": "Not applicable"
      },
      {
        "letter": "E",
        "text": "No testing"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Regression testing ensures that updates don't negatively impact existing functionality."
  }
];

export const questionsById: Record<number, Question> = Object.fromEntries(
  questions.map(q => [q.id, q])
);
