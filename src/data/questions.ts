import { questionsAug2026 } from "./questions-aug-2026";

export type Question = {
  id: number;
  text: string;
  domain: string;
  level: "associate" | "professional";
  options: { letter: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  source?: string; // official docs page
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
        "text": "Support for working with complex nested data from JSON files"
      },
      {
        "letter": "B",
        "text": "Improved cluster performance"
      },
      {
        "letter": "C",
        "text": "Enhanced network throughput"
      },
      {
        "letter": "D",
        "text": "Reduced memory footprint"
      }
    ],
    "correctAnswer": "A",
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
        "text": "Worker node operating systems"
      },
      {
        "letter": "D",
        "text": "Databricks web application and workspace"
      }
    ],
    "correctAnswer": "D",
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
        "text": "Support for both batch and streaming workloads"
      },
      {
        "letter": "D",
        "text": "Integrated machine learning feature store"
      }
    ],
    "correctAnswer": "C",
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
        "text": "By requiring all teams to use the same notebook format"
      },
      {
        "letter": "D",
        "text": "By providing a unified platform with shared governance and data access"
      }
    ],
    "correctAnswer": "D",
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
        "text": "Replace Apache Spark"
      },
      {
        "letter": "C",
        "text": "Provide centralized governance and fine-grained access control"
      },
      {
        "letter": "D",
        "text": "Simplify cluster management"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Unity Catalog offers a three-level namespace (catalog.schema.object), role-based access, row/column-level masking, and centralized metadata governance."
  },
  {
    "id": 7,
    "text": "Which Databricks Git folders feature enables version control and collaborative development?",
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
    "explanation": "Git folders (formerly Databricks Repos) connect to a Git provider and support branching, merging, committing and pushing."
  },
  {
    "id": 8,
    "text": "What does the Databricks lakehouse architecture unify?",
    "domain": "Domain 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Data lakes and data warehouses in a single platform"
      },
      {
        "letter": "B",
        "text": "Only data warehousing"
      },
      {
        "letter": "C",
        "text": "Only data lakes"
      },
      {
        "letter": "D",
        "text": "File storage systems only"
      }
    ],
    "correctAnswer": "A",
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
        "text": "Executes user queries"
      },
      {
        "letter": "D",
        "text": "Hosts workspace UI, orchestration, and metadata services"
      }
    ],
    "correctAnswer": "D",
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
        "text": "They cannot support BI tools"
      },
      {
        "letter": "C",
        "text": "They eliminate the need for data modeling"
      },
      {
        "letter": "D",
        "text": "They use serverless compute with automatic scaling"
      }
    ],
    "correctAnswer": "D",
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
        "text": "JSON without schema"
      },
      {
        "letter": "C",
        "text": "Uncompressed text files"
      },
      {
        "letter": "D",
        "text": "Parquet with Delta Lake transaction log"
      }
    ],
    "correctAnswer": "D",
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
        "text": "Copying entire datasets"
      },
      {
        "letter": "C",
        "text": "Using external FTP servers"
      },
      {
        "letter": "D",
        "text": "Delta Sharing protocol for secure, controlled data sharing"
      }
    ],
    "correctAnswer": "D",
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
        "text": "Cluster manager"
      },
      {
        "letter": "D",
        "text": "Unity Catalog with dynamic access rules"
      }
    ],
    "correctAnswer": "D",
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
        "text": "DELETE FROM my_table WHERE age > 25"
      },
      {
        "letter": "C",
        "text": "TRUNCATE TABLE my_table WHERE age > 25"
      },
      {
        "letter": "D",
        "text": "REMOVE my_table ROWS WHERE age > 25"
      }
    ],
    "correctAnswer": "B",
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
        "text": "autoInfer=false"
      },
      {
        "letter": "C",
        "text": "cloudFiles.schemaLocation, with cloudFiles.schemaEvolutionMode"
      },
      {
        "letter": "D",
        "text": "schemaMode=STRICT"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Setting cloudFiles.schemaLocation enables schema inference and evolution. cloudFiles.schemaEvolutionMode controls what happens when a new column appears."
  },
  {
    "id": 19,
    "text": "How does Auto Loader keep values that do not match the expected schema?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It deletes them"
      },
      {
        "letter": "B",
        "text": "It converts them to null and records nothing"
      },
      {
        "letter": "C",
        "text": "It moves the source file to an archive folder"
      },
      {
        "letter": "D",
        "text": "It stores them in the rescued data column, _rescued_data"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The rescued data column holds values with a missing column, a type mismatch or a case mismatch, along with the source file path."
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
        "text": "UPDATE"
      },
      {
        "letter": "D",
        "text": "MERGE INTO"
      }
    ],
    "correctAnswer": "D",
    "explanation": "MERGE INTO matches rows on a condition, then updates, inserts or deletes them in one transaction."
  },
  {
    "id": 21,
    "text": "What is the primary advantage of using MERGE instead of separate INSERT and UPDATE statements?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Atomic operation with no intermediate inconsistent state"
      },
      {
        "letter": "B",
        "text": "Faster execution always"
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
    "correctAnswer": "A",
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
    "text": "What is the benefit of file notification mode in Auto Loader over directory listing?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Always cheaper"
      },
      {
        "letter": "B",
        "text": "No schema inference needed"
      },
      {
        "letter": "C",
        "text": "Faster detection of new files with fewer API calls"
      },
      {
        "letter": "D",
        "text": "Automatic deduplication"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Notifications avoid repeated list calls. Databricks now recommends file events, which need less setup than classic file notification."
  },
  {
    "id": 24,
    "text": "How does Delta Lake support schema evolution during ingestion?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "With mergeSchema=true to incorporate new columns"
      },
      {
        "letter": "B",
        "text": "It rejects all new columns automatically"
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
    "correctAnswer": "A",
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
        "text": "Reading messages from Kafka"
      },
      {
        "letter": "C",
        "text": "Loading data from cloud object storage into tables"
      },
      {
        "letter": "D",
        "text": "Schema inference only"
      }
    ],
    "correctAnswer": "C",
    "explanation": "COPY INTO loads files from cloud storage into Delta tables. It is idempotent, so loaded files are skipped on later runs."
  },
  {
    "id": 26,
    "text": "What does the Auto Loader schema evolution mode failOnNewColumns do when a new column appears?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Adds the column and continues"
      },
      {
        "letter": "B",
        "text": "Fails the stream until the schema is updated or the file is removed"
      },
      {
        "letter": "C",
        "text": "Ignores the column"
      },
      {
        "letter": "D",
        "text": "Stores the column in _rescued_data"
      }
    ],
    "correctAnswer": "B",
    "explanation": "failOnNewColumns enforces a strict schema contract. The schema is not updated automatically."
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
        "text": "Spark UI metrics"
      },
      {
        "letter": "C",
        "text": "Unity Catalog data lineage"
      },
      {
        "letter": "D",
        "text": "Auto Loader only"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Unity Catalog captures lineage and shows upstream and downstream dependencies."
  },
  {
    "id": 28,
    "text": "When configuring Auto Loader for production, which setting lets the stream resume without reprocessing files?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "checkpointLocation"
      },
      {
        "letter": "B",
        "text": "cloudFiles.schemaHints"
      },
      {
        "letter": "C",
        "text": "cloudFiles.format"
      },
      {
        "letter": "D",
        "text": "spark.driver.memory"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The checkpoint stores stream progress and file state. Use a separate checkpoint for each stream."
  },
  {
    "id": 29,
    "text": "Which transformation can be applied directly within a COPY INTO command?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Column selection, type casting, and filtering"
      },
      {
        "letter": "B",
        "text": "Window functions only"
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
    "correctAnswer": "A",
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
        "text": "Disable schema inference"
      },
      {
        "letter": "C",
        "text": "Manually validate schema before loading"
      },
      {
        "letter": "D",
        "text": "Configure schemaLocation for schema tracking and evolution"
      }
    ],
    "correctAnswer": "D",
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
        "text": "MERGE statements only"
      },
      {
        "letter": "C",
        "text": "Bulk COPY INTO from cloud storage"
      },
      {
        "letter": "D",
        "text": "Manual file uploads"
      }
    ],
    "correctAnswer": "C",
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
        "text": "Error is thrown requiring checkpoint specification"
      },
      {
        "letter": "B",
        "text": "Data is not persisted"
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
    "correctAnswer": "A",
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
    "text": "By default, how long are unreferenced Delta data files kept before VACUUM can remove them?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "30 days"
      },
      {
        "letter": "B",
        "text": "1 day"
      },
      {
        "letter": "C",
        "text": "Indefinitely"
      },
      {
        "letter": "D",
        "text": "7 days"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The default for deletedFileRetentionDuration is 7 days. Transaction log files are kept 30 days by default, and VACUUM does not remove them."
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
        "text": "Shrink table size automatically"
      },
      {
        "letter": "C",
        "text": "Enable time travel"
      },
      {
        "letter": "D",
        "text": "Coalesce small files into fewer, larger files for better query performance"
      }
    ],
    "correctAnswer": "D",
    "explanation": "OPTIMIZE consolidates small files into larger ones, reducing the number of files scanned during queries and improving performance."
  },
  {
    "id": 37,
    "text": "Which command removes data files that a Delta table no longer references?",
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
        "text": "TRUNCATE"
      },
      {
        "letter": "D",
        "text": "VACUUM"
      }
    ],
    "correctAnswer": "D",
    "explanation": "VACUUM deletes unreferenced data files older than the retention period. Log files are cleaned up separately. Older versions can no longer be queried."
  },
  {
    "id": 38,
    "text": "You run VACUUM with default settings. What happens to time travel?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Nothing changes for 30 days"
      },
      {
        "letter": "B",
        "text": "Retention has no effect on time travel"
      },
      {
        "letter": "C",
        "text": "Versions older than the 7-day retention period can no longer be queried"
      },
      {
        "letter": "D",
        "text": "All earlier versions are lost at once"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Time travel needs both the log and the data files. VACUUM removes data files past the 7-day default."
  },
  {
    "id": 39,
    "text": "Which scenario best suits COPY INTO rather than Auto Loader?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Continuous incremental ingestion"
      },
      {
        "letter": "B",
        "text": "Streaming from message queues"
      },
      {
        "letter": "C",
        "text": "One-time bulk load of static data files"
      },
      {
        "letter": "D",
        "text": "Millions of files with frequent schema changes"
      }
    ],
    "correctAnswer": "C",
    "explanation": "COPY INTO suits occasional loads of thousands of files in SQL. Auto Loader suits continuous loads, millions of files and changing schemas."
  },
  {
    "id": 40,
    "text": "What does cloudFiles.inferColumnTypes do in Auto Loader?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Disables schema inference"
      },
      {
        "letter": "B",
        "text": "Rejects files with new columns"
      },
      {
        "letter": "C",
        "text": "Infers exact types for JSON, CSV and XML instead of treating every column as a string"
      },
      {
        "letter": "D",
        "text": "Requires a manual schema"
      }
    ],
    "correctAnswer": "C",
    "explanation": "By default, JSON, CSV and XML columns are inferred as strings. This option infers types from sample data."
  },
  {
    "id": 41,
    "text": "Which parameter in Auto Loader specifies where schema metadata is stored for tracking evolution?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "cloudFiles.schemaLocation"
      },
      {
        "letter": "B",
        "text": "schemaCatalog"
      },
      {
        "letter": "C",
        "text": "schemaMetadata"
      },
      {
        "letter": "D",
        "text": "schemaPath"
      }
    ],
    "correctAnswer": "A",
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
        "text": "Replace UPDATE operations"
      },
      {
        "letter": "C",
        "text": "Reduce storage overhead of DELETE operations on large tables"
      },
      {
        "letter": "D",
        "text": "Enable data compression only"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Deletion Vectors mark rows as deleted in metadata without rewriting entire files, reducing I/O and storage overhead for DELETE operations."
  },
  {
    "id": 44,
    "text": "When does traditional partitioning help a Delta table?",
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
        "text": "Only for streaming tables"
      },
      {
        "letter": "D",
        "text": "When frequent filters are applied on specific columns to improve query performance"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Partitioning can help filters on a low-cardinality column. Databricks recommends liquid clustering instead for most tables."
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
        "text": "OPTIMIZE"
      },
      {
        "letter": "C",
        "text": "Change Data Feed (CDF)"
      },
      {
        "letter": "D",
        "text": "Time Travel alone"
      }
    ],
    "correctAnswer": "C",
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
        "text": "Requires partitioning setup"
      },
      {
        "letter": "C",
        "text": "Clustering keys can change without rewriting existing data at once"
      },
      {
        "letter": "D",
        "text": "Prevents all updates"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Liquid clustering replaces partitioning and ZORDER. New data uses the new keys, and OPTIMIZE FULL reclusters the rest."
  },
  {
    "id": 49,
    "text": "When would you use ZORDER clustering in Delta tables?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "When multiple columns are frequently used in range filters together"
      },
      {
        "letter": "B",
        "text": "For columns that queries never filter on"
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
    "correctAnswer": "A",
    "explanation": "ZORDER groups related data so filters read fewer files. For new tables, Databricks recommends liquid clustering, which cannot be combined with ZORDER."
  },
  {
    "id": 50,
    "text": "How does Auto Loader avoid loading the same file twice?",
    "domain": "Domain 2: Development & Ingestion",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It deletes each file after reading it"
      },
      {
        "letter": "B",
        "text": "It records processed files in the stream checkpoint"
      },
      {
        "letter": "C",
        "text": "It compares every row with the target table"
      },
      {
        "letter": "D",
        "text": "It cannot avoid it"
      }
    ],
    "correctAnswer": "B",
    "explanation": "File state is kept in the checkpoint, so a restarted stream continues where it stopped."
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
        "text": "Requires table joins first"
      },
      {
        "letter": "C",
        "text": "Supports complex ON conditions including multiple columns and functions"
      },
      {
        "letter": "D",
        "text": "Cannot handle conditionals"
      }
    ],
    "correctAnswer": "C",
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
        "text": "COUNT_IF(member_id IS NULL)"
      },
      {
        "letter": "C",
        "text": "SUM(NULL)"
      },
      {
        "letter": "D",
        "text": "COUNT_MISSING(member_id)"
      }
    ],
    "correctAnswer": "B",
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
        "text": "Compresses data"
      },
      {
        "letter": "C",
        "text": "Flattens arrays into separate rows"
      },
      {
        "letter": "D",
        "text": "Encrypts columns"
      }
    ],
    "correctAnswer": "C",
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
        "text": "NTILE()"
      },
      {
        "letter": "D",
        "text": "DENSE_RANK()"
      }
    ],
    "correctAnswer": "D",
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
        "text": "ARRAY_FETCH(array, index)"
      },
      {
        "letter": "C",
        "text": "FETCH_ARRAY()"
      },
      {
        "letter": "D",
        "text": "ELEMENT_AT(array, index)"
      }
    ],
    "correctAnswer": "D",
    "explanation": "element_at uses 1-based positions for arrays, and keys for maps. With ANSI mode on, an array index out of range raises an error. try_element_at returns null."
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
        "text": "Error is thrown"
      },
      {
        "letter": "D",
        "text": "No rows produced"
      }
    ],
    "correctAnswer": "D",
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
        "text": "MAP()"
      },
      {
        "letter": "B",
        "text": "APPLY()"
      },
      {
        "letter": "C",
        "text": "FOREACH()"
      },
      {
        "letter": "D",
        "text": "TRANSFORM()"
      }
    ],
    "correctAnswer": "D",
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
        "text": "CREATE TEMP"
      },
      {
        "letter": "C",
        "text": "WITH"
      },
      {
        "letter": "D",
        "text": "DECLARE"
      }
    ],
    "correctAnswer": "C",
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
        "text": "Improves readability and allows reusing subqueries without duplication"
      },
      {
        "letter": "B",
        "text": "Improves query execution speed always"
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
    "correctAnswer": "A",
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
        "text": "CONCAT(array1, array2)"
      },
      {
        "letter": "B",
        "text": "ARRAY_JOIN()"
      },
      {
        "letter": "C",
        "text": "CONCAT_WS()"
      },
      {
        "letter": "D",
        "text": "APPEND()"
      }
    ],
    "correctAnswer": "A",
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
        "text": "MERGE"
      },
      {
        "letter": "C",
        "text": "JOIN"
      },
      {
        "letter": "D",
        "text": "APPEND"
      }
    ],
    "correctAnswer": "C",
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
        "text": "No functional difference"
      },
      {
        "letter": "C",
        "text": "INNER returns only matching rows; LEFT returns all from left table plus matches from right"
      },
      {
        "letter": "D",
        "text": "LEFT is deprecated"
      }
    ],
    "correctAnswer": "C",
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
        "text": "MERGE with matched update clause"
      },
      {
        "letter": "C",
        "text": "UPDATE to overwrite old values with new"
      },
      {
        "letter": "D",
        "text": "REPLACE entire table"
      }
    ],
    "correctAnswer": "B",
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
        "text": "DELETE and INSERT"
      },
      {
        "letter": "C",
        "text": "REPLACE table"
      },
      {
        "letter": "D",
        "text": "MATCHED UPDATE old rows with is_current=false and INSERT new row with is_current=true"
      }
    ],
    "correctAnswer": "D",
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
        "text": "ORDER BY"
      },
      {
        "letter": "C",
        "text": "ROWS BETWEEN"
      },
      {
        "letter": "D",
        "text": "PARTITION BY within OVER clause"
      }
    ],
    "correctAnswer": "D",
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
        "text": "Sort order only"
      },
      {
        "letter": "C",
        "text": "Partition boundaries"
      },
      {
        "letter": "D",
        "text": "The physical range of rows to include in the window calculation"
      }
    ],
    "correctAnswer": "D",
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
        "text": "EXPLODE()"
      },
      {
        "letter": "C",
        "text": "FOLD()"
      },
      {
        "letter": "D",
        "text": "SPLIT()"
      }
    ],
    "correctAnswer": "A",
    "explanation": "reduce combines the elements of an array into one value. aggregate is a synonym for it."
  },
  {
    "id": 73,
    "text": "How do you split a delimited string into an array in Spark SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "SPLIT(string, delimiter)"
      },
      {
        "letter": "B",
        "text": "STRING_TO_ARRAY()"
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
    "correctAnswer": "A",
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
        "text": "DROP_NULL"
      },
      {
        "letter": "C",
        "text": "COALESCE() or IFNULL()"
      },
      {
        "letter": "D",
        "text": "NULLIFY()"
      }
    ],
    "correctAnswer": "C",
    "explanation": "COALESCE returns the first non-null value. IFNULL replaces a null with a second value."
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
        "text": "Speeds up all queries"
      },
      {
        "letter": "C",
        "text": "Replaces joins"
      },
      {
        "letter": "D",
        "text": "Provides organized hierarchy for related fields and enables easy access"
      }
    ],
    "correctAnswer": "D",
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
        "text": "struct_name.field_name"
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
    "explanation": "Struct fields use dot notation, such as address.city. For a JSON string column, use the colon syntax or get_json_object."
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
        "text": "MERGE_STRINGS()"
      },
      {
        "letter": "C",
        "text": "CONCAT_WS(separator, col1, col2, ...)"
      },
      {
        "letter": "D",
        "text": "CONCAT()"
      }
    ],
    "correctAnswer": "C",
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
        "text": "UNION ALL is faster always"
      },
      {
        "letter": "C",
        "text": "UNION handles nulls differently"
      },
      {
        "letter": "D",
        "text": "UNION removes duplicates; UNION ALL keeps all rows including duplicates"
      }
    ],
    "correctAnswer": "D",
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
        "text": "JOIN a table to itself using aliases and matching conditions"
      },
      {
        "letter": "B",
        "text": "SELECT * FROM table"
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
    "correctAnswer": "A",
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
        "text": "Replaces WHERE"
      },
      {
        "letter": "C",
        "text": "Sorts results"
      },
      {
        "letter": "D",
        "text": "Filters groups after aggregation"
      }
    ],
    "correctAnswer": "D",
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
        "text": "Multiple self-joins"
      },
      {
        "letter": "B",
        "text": "SUM() with window function and ROWS BETWEEN"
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
    "correctAnswer": "B",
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
        "text": "Calculates percentiles"
      },
      {
        "letter": "C",
        "text": "Divides rows into n buckets and assigns bucket numbers"
      },
      {
        "letter": "D",
        "text": "Removes nulls"
      }
    ],
    "correctAnswer": "C",
    "explanation": "NTILE(n) distributes rows into n equal-sized buckets (or as close as possible), useful for quartiles or percentiles."
  },
  {
    "id": 86,
    "text": "How would you calculate the median value in Spark SQL?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "MODE()"
      },
      {
        "letter": "B",
        "text": "MEDIAN() or PERCENTILE_CONT(0.5)"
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
    "explanation": "MEDIAN is equivalent to the 50th percentile and interpolates between the two middle values when needed."
  },
  {
    "id": 87,
    "text": "What transformation is needed to convert nested JSON into multiple rows?",
    "domain": "Domain 3: Data Processing & Transformations",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "explode() function on array or map columns"
      },
      {
        "letter": "B",
        "text": "FLATTEN() only"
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
    "correctAnswer": "A",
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
        "text": "EXPLODE(map_column)"
      },
      {
        "letter": "B",
        "text": "ELEMENT_AT()"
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
    "correctAnswer": "A",
    "explanation": "Exploding a map gives one row per entry, with a key column and a value column. Structs cannot be exploded."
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
        "text": "For most queries"
      },
      {
        "letter": "C",
        "text": "Never in production"
      },
      {
        "letter": "D",
        "text": "To create Cartesian product of all row combinations"
      }
    ],
    "correctAnswer": "D",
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
        "text": "Sampling"
      },
      {
        "letter": "C",
        "text": "Compression"
      },
      {
        "letter": "D",
        "text": "Cleansing and normalization (lowercase, trim, date formatting)"
      }
    ],
    "correctAnswer": "D",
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
    "explanation": "Pools keep idle instances ready, so clusters start faster. Serverless compute is now the usual choice when fast startup matters."
  },
  {
    "id": 95,
    "text": "What is the most likely reason historical data is unavailable for Time Travel?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "VACUUM removed the old data files"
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
    "explanation": "Time travel needs the data files for a version. VACUUM removes files past the retention period, 7 days by default."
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
        "text": "Fail fast without notification"
      },
      {
        "letter": "C",
        "text": "Manual intervention always"
      },
      {
        "letter": "D",
        "text": "Try-catch blocks with logging, alerting, and graceful failure modes"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Production pipelines require comprehensive error handling with logging, monitoring, and alerts to enable quick resolution."
  },
  {
    "id": 97,
    "text": "Which Lakeflow Jobs feature reruns a task automatically when it fails?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Task dependencies"
      },
      {
        "letter": "B",
        "text": "Cluster pools"
      },
      {
        "letter": "C",
        "text": "No retry capability"
      },
      {
        "letter": "D",
        "text": "Retries configured on the task"
      }
    ],
    "correctAnswer": "D",
    "explanation": "You set how many times a task is retried. Many errors are temporary and clear on a retry."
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
        "text": "Metrics API, alerts on failure/timeout, and execution logs"
      },
      {
        "letter": "B",
        "text": "Manual checks only"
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
    "correctAnswer": "A",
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
        "text": "A scheduled trigger, such as Quartz cron 0 0 9 * * ? for 9 AM daily"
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
    "explanation": "Databricks schedules use Quartz cron syntax, which starts with a seconds field. A five-field Unix expression is not valid."
  },
  {
    "id": 101,
    "text": "What should be included in a data quality check before production ingestion?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Row counts, null percentages, schema validation, and outlier detection"
      },
      {
        "letter": "B",
        "text": "File size only"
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
    "correctAnswer": "A",
    "explanation": "Production data quality gates validate schema, row counts, nulls, and outliers to catch issues before downstream consumption."
  },
  {
    "id": 102,
    "text": "How do Lakeflow Jobs differ from running a single SQL query on a schedule?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Jobs orchestrate many tasks with dependencies and notifications"
      },
      {
        "letter": "B",
        "text": "No difference"
      },
      {
        "letter": "C",
        "text": "Jobs are slower"
      },
      {
        "letter": "D",
        "text": "Jobs cannot handle errors"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Lakeflow Jobs (formerly Databricks Workflows) run task graphs with retries, conditions, loops and notifications."
  },
  {
    "id": 103,
    "text": "What is the purpose of task dependencies in Databricks Jobs?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Define execution order and data flow, ensuring tasks run in proper sequence"
      },
      {
        "letter": "B",
        "text": "Slows down execution"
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
    "correctAnswer": "A",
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
        "text": "Manual cluster management"
      },
      {
        "letter": "C",
        "text": "Use job clusters with cluster pools for faster provisioning"
      },
      {
        "letter": "D",
        "text": "Not possible"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Pools keep idle instances ready for job clusters. Serverless jobs avoid cluster startup altogether."
  },
  {
    "id": 105,
    "text": "How do you handle schema drift in production pipelines?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Enable mergeSchema=true and validate against expectations"
      },
      {
        "letter": "B",
        "text": "Ignore new columns"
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
    "correctAnswer": "A",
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
        "text": "Multi-channel alerts (email, Slack) on failure/timeout with severity levels"
      },
      {
        "letter": "B",
        "text": "No alerting needed"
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
    "correctAnswer": "A",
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
    "explanation": "You commit and push from a Git folder, then create and merge the pull request with your Git provider. Git folders can also merge branches directly."
  },
  {
    "id": 109,
    "text": "What main benefit do Git folders offer for collaborative development?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Faster execution"
      },
      {
        "letter": "B",
        "text": "Automatic testing"
      },
      {
        "letter": "C",
        "text": "Working with multiple development branches and version control"
      },
      {
        "letter": "D",
        "text": "No benefit over shared notebooks"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Git folders (formerly Databricks Repos) support branches, conflict resolution and version history."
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
        "text": "No CI/CD available"
      },
      {
        "letter": "C",
        "text": "Direct UI changes in production"
      },
      {
        "letter": "D",
        "text": "REST API or Databricks CLI with Git-based CI/CD tools"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Databricks jobs can be deployed via REST API or CLI, integrating with GitHub Actions, GitLab CI, or other CI/CD platforms."
  },
  {
    "id": 111,
    "text": "What is the purpose of Declarative Automation Bundles in Databricks?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "File storage"
      },
      {
        "letter": "B",
        "text": "Cluster management only"
      },
      {
        "letter": "C",
        "text": "Not recommended"
      },
      {
        "letter": "D",
        "text": "Define infrastructure-as-code for jobs, pipelines, and resources in YAML"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Declarative Automation Bundles (formerly Databricks Asset Bundles) define jobs, pipelines and other resources in YAML for repeatable deployment."
  },
  {
    "id": 112,
    "text": "How do you deploy a Lakeflow Job with Declarative Automation Bundles?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Define in YAML and deploy with `databricks bundle deploy`"
      },
      {
        "letter": "B",
        "text": "Manual UI clicks"
      },
      {
        "letter": "C",
        "text": "REST API only"
      },
      {
        "letter": "D",
        "text": "Bundles cannot deploy jobs"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Define the job in YAML, then run databricks bundle deploy for the chosen target."
  },
  {
    "id": 113,
    "text": "What is the benefit of defining targets in a Declarative Automation Bundle?",
    "domain": "Domain 4: Productionizing Pipelines",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No benefit"
      },
      {
        "letter": "B",
        "text": "Slower deployment"
      },
      {
        "letter": "C",
        "text": "Not supported"
      },
      {
        "letter": "D",
        "text": "Support different configs (dev/staging/prod) with single YAML source"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Each target sets its own workspace and variable values, so one codebase serves dev, staging and prod."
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
        "text": "Deploy from Git with a bundle in a CI/CD pipeline"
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
    "explanation": "A CI/CD pipeline deploys the reviewed code from Git, so production matches the main branch."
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
        "text": "Multiple data warehouses"
      },
      {
        "letter": "C",
        "text": "Single source of truth with unified access controls and governance"
      },
      {
        "letter": "D",
        "text": "No solution available"
      }
    ],
    "correctAnswer": "C",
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
        "text": "No data quality improvements"
      },
      {
        "letter": "C",
        "text": "ACID-compliant transactions with schema enforcement"
      },
      {
        "letter": "D",
        "text": "Requires external validation only"
      }
    ],
    "correctAnswer": "C",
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
        "text": "Ensure data quality, compliance, privacy, and secure access across the organization"
      },
      {
        "letter": "B",
        "text": "Slows down innovation"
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
    "correctAnswer": "A",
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
    "text": "What is a data quality expectation in a Lakeflow pipeline?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Optional annotations"
      },
      {
        "letter": "B",
        "text": "A rule checked on each row that can warn, drop the row or fail the update"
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
    "explanation": "The default action is warn: the invalid row is kept and counted. Drop and fail must be chosen."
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
        "text": "Not possible"
      },
      {
        "letter": "C",
        "text": "Lineage API and workspace UI showing upstream/downstream dependencies"
      },
      {
        "letter": "D",
        "text": "Requires external tools only"
      }
    ],
    "correctAnswer": "C",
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
        "text": "Final business logic"
      },
      {
        "letter": "C",
        "text": "Cleansing, validation, deduplication, and joining Bronze data"
      },
      {
        "letter": "D",
        "text": "Reporting only"
      }
    ],
    "correctAnswer": "C",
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
        "text": "Gold"
      },
      {
        "letter": "B",
        "text": "Bronze"
      },
      {
        "letter": "C",
        "text": "Silver"
      },
      {
        "letter": "D",
        "text": "All layers equally"
      }
    ],
    "correctAnswer": "A",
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
        "text": "Filters rows based on user attributes, restricting view of sensitive data"
      },
      {
        "letter": "B",
        "text": "Applies encryption"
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
    "correctAnswer": "A",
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
        "text": "Replace sensitive values (SSN, salary) with masked versions for unauthorized users"
      },
      {
        "letter": "B",
        "text": "Not supported"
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
    "correctAnswer": "A",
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
        "text": "Internal sharing only"
      },
      {
        "letter": "C",
        "text": "Securely share Delta tables across organizations without copying data"
      },
      {
        "letter": "D",
        "text": "Not recommended"
      }
    ],
    "correctAnswer": "C",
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
    "text": "Which Lakeflow pipelines feature helps identify data quality issues?",
    "domain": "Domain 5: Data Governance & Quality",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Expectations, with results recorded in the event log and shown in the UI"
      },
      {
        "letter": "B",
        "text": "Only metadata"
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
    "correctAnswer": "A",
    "explanation": "Expectation metrics are written to the pipeline event log, so you can follow quality over time."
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
  [...questions, ...questionsAug2026].map(q => [q.id, q])
);
