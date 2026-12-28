import { questionsAug2026 } from "./questions-aug-2026";
import { sectionQuestions } from "./questions-sections";

export type Question = {
  id: number;
  text: string;
  domain: string;
  level: "associate";
  options: { letter: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  objective?: string; // exam guide objective, such as "3.5"; missing when outside the current guide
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
    "explanation": "Array functions in Spark SQL (like explode, map_keys, etc.) are specifically designed to handle complex nested data structures common in JSON and other semi-structured data formats.",
    "objective": "2.7"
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
    "explanation": "The Databricks web application, workspace UI, and control plane services are all hosted in the control plane managed by Databricks. Data and compute remain in the customer's cloud account.",
    "objective": "1.1"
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
    "explanation": "Delta Lake provides ACID-compliant transactions, schema enforcement, and the ability to handle both batch and streaming data in the same table, bridging data lake and data warehouse capabilities.",
    "objective": "1.1"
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
    "explanation": "Databricks provides unified governance, shared metastores, and collaborative notebooks that enable teams to work together while maintaining security through access controls.",
    "objective": "1.1"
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
    "explanation": "The Databricks Jobs dashboard and run history provide comprehensive visibility into job execution, logs, and metrics for troubleshooting.",
    "objective": "6.2"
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
    "explanation": "Unity Catalog offers a three-level namespace (catalog.schema.object), role-based access, row/column-level masking, and centralized metadata governance.",
    "objective": "1.1"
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
    "explanation": "Git folders (formerly Databricks Repos) connect to a Git provider and support branching, merging, committing and pushing.",
    "objective": "5.1"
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
    "explanation": "The lakehouse combines the scalability and flexibility of data lakes with the governance and performance of data warehouses using Delta Lake as the storage layer.",
    "objective": "1.1"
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
    "explanation": "The control plane provides the web interface, job orchestration, metadata management, and security services while customer data remains in the data plane.",
    "objective": "1.1"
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
    "explanation": "Databricks SQL Warehouses provide serverless compute with automatic scaling, separation of compute and storage, and built-in optimization without manual management.",
    "objective": "1.2"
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
    "explanation": "Delta Lake on top of Parquet provides ACID transactions, schema enforcement, time travel, and optimized performance for lakehouse workloads.",
    "objective": "1.1"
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
    "explanation": "Unity Catalog provides fine-grained access control including row filters and column masks to restrict data visibility at query time.",
    "objective": "7.3"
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
    "explanation": "Delta tables are organized as Parquet files in a directory with a _delta_log subdirectory containing transaction metadata and history.",
    "objective": "1.1"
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
    "explanation": "Auto Loader uses Spark Structured Streaming to incrementally detect new files in cloud storage and process them in micro-batches.",
    "objective": "2.3"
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
    "explanation": "Auto Loader monitors cloud storage locations and automatically detects new files, enabling incremental ingestion without manual file tracking.",
    "objective": "2.3"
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
    "explanation": "Setting cloudFiles.schemaLocation enables schema inference and evolution. cloudFiles.schemaEvolutionMode controls what happens when a new column appears.",
    "objective": "2.3"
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
    "explanation": "The rescued data column holds values with a missing column, a type mismatch or a case mismatch, along with the source file path.",
    "objective": "2.3"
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
    "explanation": "MERGE INTO matches rows on a condition, then updates, inserts or deletes them in one transaction.",
    "objective": "3.1"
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
    "explanation": "MERGE provides atomicity—all matching rows are updated, inserted, or deleted in a single transaction, preventing inconsistencies.",
    "objective": "3.1"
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
    "explanation": "Directory listing mode polls the cloud storage directory using list object API calls to detect new files.",
    "objective": "2.3"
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
    "explanation": "Notifications avoid repeated list calls. Databricks now recommends file events, which need less setup than classic file notification.",
    "objective": "2.3"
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
    "explanation": "The mergeSchema=true option allows Delta Lake to accept new columns from incoming data and add them to the table schema automatically.",
    "objective": "2.2"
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
    "explanation": "COPY INTO loads files from cloud storage into Delta tables. It is idempotent, so loaded files are skipped on later runs.",
    "objective": "2.2"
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
    "explanation": "failOnNewColumns enforces a strict schema contract. The schema is not updated automatically.",
    "objective": "2.3"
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
    "explanation": "Unity Catalog captures lineage and shows upstream and downstream dependencies.",
    "objective": "1.1"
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
    "explanation": "The checkpoint stores stream progress and file state. Use a separate checkpoint for each stream.",
    "objective": "2.3"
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
    "explanation": "COPY INTO supports SELECT transformations allowing column selection, casting, and WHERE filtering during the load.",
    "objective": "2.2"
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
    "explanation": "The checkpoint directory stores offset information and processing state, enabling resumption from the last processed file without reprocessing.",
    "objective": "2.3"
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
    "explanation": "Setting cloudFiles.schemaLocation enables Auto Loader to track and evolve schemas automatically as files with new columns arrive.",
    "objective": "2.3"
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
    "explanation": "COPY INTO is optimized for bulk loading from cloud storage and provides the highest throughput for large data volumes.",
    "objective": "2.2"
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
    "explanation": "Checkpoint location is mandatory for streaming writes to enable recovery and exactly-once semantics. Omitting it causes an error.",
    "objective": "2.3"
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
    "explanation": "Delta Time Travel allows querying data at any point in history using AS OF TIMESTAMP or AS OF VERSION syntax.",
    "objective": "1.1"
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
    "explanation": "The default for deletedFileRetentionDuration is 7 days. Transaction log files are kept 30 days by default, and VACUUM does not remove them.",
    "objective": "6.4"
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
    "explanation": "OPTIMIZE consolidates small files into larger ones, reducing the number of files scanned during queries and improving performance.",
    "objective": "6.4"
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
    "explanation": "VACUUM deletes unreferenced data files older than the retention period. Log files are cleaned up separately. Older versions can no longer be queried.",
    "objective": "6.4"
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
    "explanation": "Time travel needs both the log and the data files. VACUUM removes data files past the 7-day default.",
    "objective": "6.4"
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
    "explanation": "COPY INTO suits occasional loads of thousands of files in SQL. Auto Loader suits continuous loads, millions of files and changing schemas.",
    "objective": "2.6"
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
    "explanation": "By default, JSON, CSV and XML columns are inferred as strings. This option infers types from sample data.",
    "objective": "2.3"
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
    "explanation": "cloudFiles.schemaLocation defines the directory where Auto Loader stores schema history to track and apply schema evolution.",
    "objective": "2.3"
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
    "explanation": "Delta Lake's mergeSchema and schema evolution capabilities allow adding columns and handling changes without recreating tables.",
    "objective": "1.1"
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
    "explanation": "Partitioning can help filters on a low-cardinality column. Databricks recommends liquid clustering instead for most tables.",
    "objective": "6.4"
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
    "explanation": "COUNT_IF(column IS NULL) counts rows where the specified column is null, useful for data quality checks.",
    "objective": "3.7"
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
    "explanation": "Liquid clustering replaces partitioning and ZORDER. New data uses the new keys, and OPTIMIZE FULL reclusters the rest.",
    "objective": "6.4"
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
    "explanation": "ZORDER groups related data so filters read fewer files. For new tables, Databricks recommends liquid clustering, which cannot be combined with ZORDER.",
    "objective": "6.4"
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
    "explanation": "File state is kept in the checkpoint, so a restarted stream continues where it stopped.",
    "objective": "2.3"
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
    "explanation": "MERGE's ON clause supports complex conditions with multiple columns, expressions, and functions for flexible matching logic.",
    "objective": "3.1"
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
    "explanation": "Without checkpoints, Auto Loader cannot track processed files, leading to duplicates and loss of exactly-once semantics on resume.",
    "objective": "2.3"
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
    "explanation": "COUNT_IF with the IS NULL predicate counts rows where member_id is null, returning the total count of missing values.",
    "objective": "3.4"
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
    "explanation": "The explode function transforms an array column into separate rows, one element per row, useful for unnesting complex data structures.",
    "objective": "3.3"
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
    "explanation": "element_at uses 1-based positions for arrays, and keys for maps. With ANSI mode on, an array index out of range raises an error. try_element_at returns null.",
    "objective": "3.3"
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
    "explanation": "Explode produces no rows for empty arrays, effectively filtering them out during unnesting operations.",
    "objective": "3.3"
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
    "explanation": "JOIN combines rows from multiple tables based on matching conditions, while UNION stacks results vertically.",
    "objective": "3.2"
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
    "explanation": "INNER JOIN returns rows where both tables match. LEFT JOIN returns all left table rows plus matching right rows (nulls for non-matches).",
    "objective": "3.2"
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
    "explanation": "DISTINCT removes duplicate rows based on all columns, or you can use dropDuplicates() in DataFrame API for specific columns.",
    "objective": "3.4"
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
    "explanation": "MERGE with an UPDATE clause in the MATCHED condition allows SCD Type 1 implementation, overwriting old values with new ones.",
    "objective": "3.1"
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
    "explanation": "PARTITION BY in the OVER clause defines logical groups for window calculations, while ORDER BY sorts within the window.",
    "objective": "3.4"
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
    "explanation": "The SPLIT() function separates a string by a delimiter (regex), returning an array of substrings.",
    "objective": "3.3"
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
    "explanation": "CAST converts values between data types, e.g., CAST(age AS STRING) or CAST(\"123\" AS INT).",
    "objective": "3.1"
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
    "explanation": "COALESCE returns the first non-null value. IFNULL replaces a null with a second value.",
    "objective": "3.1"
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
    "explanation": "Struct columns group related fields together, improving code organization and enabling dot-notation access (e.g., address.city).",
    "objective": "3.3"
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
    "explanation": "Struct fields use dot notation, such as address.city. For a JSON string column, use the colon syntax or get_json_object.",
    "objective": "3.3"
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
    "explanation": "UNION applies DISTINCT to remove duplicate rows, while UNION ALL keeps all rows including exact duplicates.",
    "objective": "3.2"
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
    "explanation": "A self-join uses aliases (e.g., t1, t2) for the same table with conditions to relate rows within that table.",
    "objective": "3.2"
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
    "explanation": "Pre-aggregation cleansing removes bad data, duplicates, and nulls to ensure accurate aggregate results.",
    "objective": "3.1"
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
    "explanation": "HAVING filters aggregated results (groups), while WHERE filters individual rows before aggregation.",
    "objective": "3.4"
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
    "explanation": "The explode() function unnests arrays and maps into separate rows, flattening nested JSON structures.",
    "objective": "3.3"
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
    "explanation": "Exploding a map gives one row per entry, with a key column and a value column. Structs cannot be exploded.",
    "objective": "3.3"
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
    "explanation": "LEFT ANTI JOIN returns only left table rows with no corresponding match in the right table, useful for finding missing data.",
    "objective": "3.2"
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
    "explanation": "CROSS JOIN produces a Cartesian product, matching every row from the left table with every row from the right, typically used for generating combinations.",
    "objective": "3.2"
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
    "explanation": "Standardization transformations ensure consistent formatting across data sources for comparison and joins.",
    "objective": "3.1"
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
    "explanation": "Temporary views exist only for the session duration and are defined as queries without creating physical copies of data.",
    "objective": "3.6"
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
    "explanation": "Pools keep idle instances ready, so clusters start faster. Serverless compute is now the usual choice when fast startup matters.",
    "objective": "1.2"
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
    "explanation": "Time travel needs the data files for a version. VACUUM removes files past the retention period, 7 days by default.",
    "objective": "6.4"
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
    "explanation": "Production pipelines require comprehensive error handling with logging, monitoring, and alerts to enable quick resolution.",
    "objective": "4.1"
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
    "explanation": "You set how many times a task is retried. Many errors are temporary and clear on a retry.",
    "objective": "4.1"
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
    "explanation": "Multi-task jobs enable complex workflows with task dependencies, allowing partial retries and better error isolation.",
    "objective": "4.2"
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
    "explanation": "Production monitoring uses Databricks Metrics API, configured alerts for failures and timeouts, and detailed execution logs.",
    "objective": "6.2"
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
    "explanation": "Databricks schedules use Quartz cron syntax, which starts with a seconds field. A five-field Unix expression is not valid.",
    "objective": "4.3"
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
    "explanation": "Production data quality gates validate schema, row counts, nulls, and outliers to catch issues before downstream consumption.",
    "objective": "3.7"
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
    "explanation": "Lakeflow Jobs (formerly Databricks Workflows) run task graphs with retries, conditions, loops and notifications.",
    "objective": "4.2"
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
    "explanation": "Task dependencies ensure pipelines execute in correct order, with downstream tasks receiving outputs from upstream tasks.",
    "objective": "4.2"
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
    "explanation": "Pools keep idle instances ready for job clusters. Serverless jobs avoid cluster startup altogether.",
    "objective": "1.2"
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
    "explanation": "Production pipelines should enable schema evolution with validation, logging changes for auditing and downstream impact analysis.",
    "objective": "2.3"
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
    "explanation": "Critical pipeline alerts should be immediate, multi-channel, and severity-based to enable fast incident response.",
    "objective": "6.2"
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
    "explanation": "You commit and push from a Git folder, then create and merge the pull request with your Git provider. Git folders can also merge branches directly.",
    "objective": "5.1"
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
    "explanation": "Git folders (formerly Databricks Repos) support branches, conflict resolution and version history.",
    "objective": "5.1"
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
    "explanation": "Databricks jobs can be deployed via REST API or CLI, integrating with GitHub Actions, GitLab CI, or other CI/CD platforms.",
    "objective": "5.4"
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
    "explanation": "Declarative Automation Bundles (formerly Databricks Asset Bundles) define jobs, pipelines and other resources in YAML for repeatable deployment.",
    "objective": "5.2"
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
    "explanation": "Define the job in YAML, then run databricks bundle deploy for the chosen target.",
    "objective": "5.4"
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
    "explanation": "Each target sets its own workspace and variable values, so one codebase serves dev, staging and prod.",
    "objective": "5.2"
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
    "explanation": "A CI/CD pipeline deploys the reviewed code from Git, so production matches the main branch.",
    "objective": "5.4"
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
    "explanation": "Production deployments should include unit tests, integration tests with representative data, and dry-run validations.",
    "objective": "5.4"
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
    "explanation": "The lakehouse provides a single governed source of truth accessed by all teams, eliminating silos and inconsistencies.",
    "objective": "1.1"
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
    "explanation": "Delta Lake's ACID transactions and schema enforcement prevent data corruption and enforce data contracts compared to raw data lakes.",
    "objective": "1.1"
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
    "explanation": "Data governance provides frameworks for quality, compliance, and security while enabling innovation through clear policies.",
    "objective": "1.1"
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
    "explanation": "Unity Catalog provides fine-grained access control with dynamic row filters and column masks applied at query time.",
    "objective": "7.3"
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
    "explanation": "The default action is warn: the invalid row is kept and counted. Drop and fail must be chosen.",
    "objective": "3.7"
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
    "explanation": "Databricks provides built-in lineage tracking through the API and UI, visualizing data flow through pipelines.",
    "objective": "1.1"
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
    "explanation": "Bronze holds raw source data with minimal changes, serving as the immutable source of truth for the medallion architecture.",
    "objective": "3.1"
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
    "explanation": "Silver layer cleans and standardizes Bronze data, removing duplicates and preparing for downstream analytics.",
    "objective": "3.1"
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
    "explanation": "Gold contains refined, aggregated data optimized for reporting, BI, and end-user queries.",
    "objective": "3.6"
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
    "explanation": "PII requires encryption, access controls, and column-level masking to meet compliance requirements (GDPR, HIPAA, etc.).",
    "objective": "7.3"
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
    "explanation": "Row filters dynamically hide rows based on user attributes (e.g., show only data where region = user_region).",
    "objective": "7.3"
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
    "explanation": "Column masks replace PII values (e.g., XXX-XX-1234 for SSN) for users without specific permissions.",
    "objective": "7.3"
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
    "explanation": "Quality monitoring detects data anomalies, while governance defines policies for access, compliance, and data usage.",
    "objective": "3.7"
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
    "explanation": "Expectation metrics are written to the pipeline event log, so you can follow quality over time.",
    "objective": "3.7"
  }
];

export const questionsById: Record<number, Question> = Object.fromEntries(
  [...questions, ...questionsAug2026, ...sectionQuestions].map(q => [q.id, q])
);
