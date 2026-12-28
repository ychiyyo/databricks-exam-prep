import type { Question } from "./questions";

// Section practice questions, written for the exam guide updated August 6, 2026.
export const sectionQuestions: Question[] = [
  {
    "id": 401,
    "text": "Which part of Databricks hosts the web application and backend services?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The classic compute plane"
      },
      {
        "letter": "B",
        "text": "The control plane"
      },
      {
        "letter": "C",
        "text": "The serverless compute plane"
      },
      {
        "letter": "D",
        "text": "The workspace storage bucket"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks manages the control plane, which includes the web application.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/getting-started/high-level-architecture"
  },
  {
    "id": 402,
    "text": "Where does serverless compute run?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "In a compute plane managed by Databricks"
      },
      {
        "letter": "B",
        "text": "In your cloud account's network"
      },
      {
        "letter": "C",
        "text": "On the driver of an all-purpose cluster"
      },
      {
        "letter": "D",
        "text": "In the control plane"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Serverless resources run in a serverless compute plane in the Databricks account.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/getting-started/high-level-architecture"
  },
  {
    "id": 403,
    "text": "Which object is the top level of Unity Catalog governance for a region?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The metastore"
      },
      {
        "letter": "B",
        "text": "The workspace"
      },
      {
        "letter": "C",
        "text": "The schema"
      },
      {
        "letter": "D",
        "text": "The cluster policy"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A metastore organizes data in a three-level namespace and attaches to the workspaces in its region.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/getting-started/high-level-architecture"
  },
  {
    "id": 404,
    "text": "What is the correct order of the three-level namespace?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "metastore.catalog.table"
      },
      {
        "letter": "B",
        "text": "schema.catalog.table"
      },
      {
        "letter": "C",
        "text": "catalog.schema.table"
      },
      {
        "letter": "D",
        "text": "workspace.schema.table"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Tables are addressed by catalog, then schema, then table name.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts"
  },
  {
    "id": 405,
    "text": "Two workspaces in the same region attach to one metastore. What does this allow?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Both share the same clusters"
      },
      {
        "letter": "B",
        "text": "Both can use the same governed tables"
      },
      {
        "letter": "C",
        "text": "Each needs its own copy of every table"
      },
      {
        "letter": "D",
        "text": "Both share notebooks automatically"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Every workspace attached to the metastore has the same view of the data, subject to permissions.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/getting-started/high-level-architecture"
  },
  {
    "id": 406,
    "text": "Which command lists the operations, users and times of past writes to a Delta table?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ANALYZE TABLE t"
      },
      {
        "letter": "B",
        "text": "DESCRIBE DETAIL t"
      },
      {
        "letter": "C",
        "text": "SHOW TABLES"
      },
      {
        "letter": "D",
        "text": "DESCRIBE HISTORY t"
      }
    ],
    "correctAnswer": "D",
    "explanation": "DESCRIBE HISTORY returns one entry per write, newest first.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/tables/history"
  },
  {
    "id": 407,
    "text": "Which query reads version 12 of a Delta table?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "SELECT * FROM t VERSION AS OF 12"
      },
      {
        "letter": "B",
        "text": "SELECT * FROM t WHERE version = 12"
      },
      {
        "letter": "C",
        "text": "SELECT * FROM t LIMIT 12"
      },
      {
        "letter": "D",
        "text": "RESTORE t VERSION 12"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Time travel uses VERSION AS OF or TIMESTAMP AS OF.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/tables/history"
  },
  {
    "id": 408,
    "text": "A bad job overwrote a table an hour ago. What is the quickest way to return the table to its earlier state?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "VACUUM t"
      },
      {
        "letter": "B",
        "text": "RESTORE TABLE t TO VERSION AS OF n"
      },
      {
        "letter": "C",
        "text": "DROP TABLE t, then recreate it"
      },
      {
        "letter": "D",
        "text": "OPTIMIZE t"
      }
    ],
    "correctAnswer": "B",
    "explanation": "RESTORE returns the table to an earlier version, as long as its data files still exist.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/tables/history"
  },
  {
    "id": 409,
    "text": "Which permission is needed to run RESTORE on a table?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "MODIFY"
      },
      {
        "letter": "B",
        "text": "SELECT only"
      },
      {
        "letter": "C",
        "text": "BROWSE"
      },
      {
        "letter": "D",
        "text": "CREATE CATALOG"
      }
    ],
    "correctAnswer": "A",
    "explanation": "RESTORE changes data, so it needs MODIFY.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/tables/history"
  },
  {
    "id": 410,
    "text": "Two jobs write to the same Delta table while analysts query it. Which Delta property keeps readers from seeing partial writes?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Column masks"
      },
      {
        "letter": "B",
        "text": "Predictive IO"
      },
      {
        "letter": "C",
        "text": "File notifications"
      },
      {
        "letter": "D",
        "text": "ACID transactions"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Each write commits as one transaction, so readers see a complete version.",
    "objective": "1.1"
  },
  {
    "id": 411,
    "text": "A write adds a column that the Delta table does not have. What happens by default?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The extra column is dropped and the write succeeds"
      },
      {
        "letter": "B",
        "text": "The column is added automatically to the table"
      },
      {
        "letter": "C",
        "text": "The table is replaced with the new schema"
      },
      {
        "letter": "D",
        "text": "The write fails because of schema enforcement"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Delta checks the schema on write. Schema evolution must be turned on explicitly.",
    "objective": "1.1"
  },
  {
    "id": 412,
    "text": "What type of data file does a Delta table store by default?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "CSV"
      },
      {
        "letter": "B",
        "text": "Parquet"
      },
      {
        "letter": "C",
        "text": "JSON"
      },
      {
        "letter": "D",
        "text": "Avro"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Delta stores Parquet data files plus a transaction log.",
    "objective": "1.1"
  },
  {
    "id": 413,
    "text": "Which kinds of assets can Unity Catalog govern?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Notebooks, dashboards and Git folders only"
      },
      {
        "letter": "B",
        "text": "Files in cloud storage, but not tables"
      },
      {
        "letter": "C",
        "text": "Delta tables, but not files or models"
      },
      {
        "letter": "D",
        "text": "Tables, volumes, functions and models"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Unity Catalog governs data and AI assets, not only tables.",
    "objective": "1.1",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts"
  },
  {
    "id": 414,
    "text": "A team needs governed storage for PDFs and images. Which Unity Catalog object should they use?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A function"
      },
      {
        "letter": "B",
        "text": "A volume"
      },
      {
        "letter": "C",
        "text": "A view"
      },
      {
        "letter": "D",
        "text": "A materialized view"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Volumes hold files that are not tables, such as documents and images.",
    "objective": "1.1"
  },
  {
    "id": 415,
    "text": "Which workload needs classic compute instead of serverless?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A scheduled Python ETL job"
      },
      {
        "letter": "B",
        "text": "A notebook that reads Delta tables"
      },
      {
        "letter": "C",
        "text": "A notebook that uses Spark RDD APIs"
      },
      {
        "letter": "D",
        "text": "An ad hoc SQL query"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Serverless supports only Spark Connect APIs, so RDD APIs are not available.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/serverless/limitations"
  },
  {
    "id": 416,
    "text": "A data scientist needs to run R notebooks. Which compute works?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Classic compute with standard access mode"
      },
      {
        "letter": "B",
        "text": "Serverless compute with environment version 5"
      },
      {
        "letter": "C",
        "text": "Classic compute with dedicated access mode"
      },
      {
        "letter": "D",
        "text": "A serverless SQL warehouse with Photon"
      }
    ],
    "correctAnswer": "C",
    "explanation": "R is not supported on serverless or standard compute.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/dedicated-overview"
  },
  {
    "id": 417,
    "text": "Which access mode does Databricks recommend for most classic workloads shared by several users?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No isolation"
      },
      {
        "letter": "B",
        "text": "Single user"
      },
      {
        "letter": "C",
        "text": "Standard"
      },
      {
        "letter": "D",
        "text": "Dedicated"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Standard compute is shared, isolates users, and enforces data permissions.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/cluster-config-best-practices"
  },
  {
    "id": 418,
    "text": "Who can use a compute resource in dedicated access mode?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Any user who has CAN ATTACH TO in the workspace"
      },
      {
        "letter": "B",
        "text": "Any user who owns a table on it"
      },
      {
        "letter": "C",
        "text": "Only the workspace admins"
      },
      {
        "letter": "D",
        "text": "The single user or group assigned to it"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Dedicated compute belongs to one user or one group.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/dedicated-overview"
  },
  {
    "id": 419,
    "text": "A new serverless job is created without changing performance settings. Which mode does it use?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Standard"
      },
      {
        "letter": "B",
        "text": "Continuous"
      },
      {
        "letter": "C",
        "text": "Performance-optimized"
      },
      {
        "letter": "D",
        "text": "Economy"
      }
    ],
    "correctAnswer": "C",
    "explanation": "New serverless jobs default to performance-optimized. Choose standard mode yourself to lower cost.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/choose-compute"
  },
  {
    "id": 420,
    "text": "A nightly serverless batch job has hours to spare before its deadline. How can the team lower its cost?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Choose standard performance mode"
      },
      {
        "letter": "B",
        "text": "Run it on a continuous trigger"
      },
      {
        "letter": "C",
        "text": "Switch it to all-purpose compute"
      },
      {
        "letter": "D",
        "text": "Move it to a pro SQL warehouse"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Standard mode costs less and suits jobs with flexible timing.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/choose-compute"
  },
  {
    "id": 421,
    "text": "What does Databricks advise about all-purpose compute for scheduled jobs?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Use it for all production jobs"
      },
      {
        "letter": "B",
        "text": "Use it when jobs run nightly"
      },
      {
        "letter": "C",
        "text": "Generally avoid it"
      },
      {
        "letter": "D",
        "text": "Use it only for SQL tasks"
      }
    ],
    "correctAnswer": "C",
    "explanation": "All-purpose compute is not optimized for automated workloads.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/choose-compute"
  },
  {
    "id": 422,
    "text": "Which SQL warehouse type supports Photon, Predictive IO and Intelligent Workload Management?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Serverless"
      },
      {
        "letter": "B",
        "text": "All three types"
      },
      {
        "letter": "C",
        "text": "Classic"
      },
      {
        "letter": "D",
        "text": "Pro"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Pro lacks Intelligent Workload Management. Classic supports only Photon.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/sql-warehouse/warehouse-types"
  },
  {
    "id": 423,
    "text": "A warehouse must connect to an on-premises database over a custom network, so serverless is not an option. Which type fits?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Jobs compute"
      },
      {
        "letter": "B",
        "text": "Single-node"
      },
      {
        "letter": "C",
        "text": "Pro"
      },
      {
        "letter": "D",
        "text": "Classic"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Databricks suggests pro when serverless is unavailable or custom networking is needed.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/choose-compute"
  },
  {
    "id": 424,
    "text": "An all-purpose cluster is often left running overnight with no activity. Which setting fixes this?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Photon acceleration"
      },
      {
        "letter": "B",
        "text": "Autoscaling maximum"
      },
      {
        "letter": "C",
        "text": "Access mode"
      },
      {
        "letter": "D",
        "text": "Automatic termination"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Auto termination stops the compute after a set period of inactivity.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/clusters-manage"
  },
  {
    "id": 425,
    "text": "What happens to a new jobs compute resource when its job finishes?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It moves to serverless"
      },
      {
        "letter": "B",
        "text": "It terminates"
      },
      {
        "letter": "C",
        "text": "It becomes all-purpose compute"
      },
      {
        "letter": "D",
        "text": "It stays on for the next job"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Jobs compute is created for the run and ends with it.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/clusters-manage"
  },
  {
    "id": 426,
    "text": "A classic cluster has a fixed size, but its load varies widely through the day. Which feature adds and removes workers as needed?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Autoscaling"
      },
      {
        "letter": "B",
        "text": "Auto termination"
      },
      {
        "letter": "C",
        "text": "Liquid clustering"
      },
      {
        "letter": "D",
        "text": "Predictive optimization"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Autoscaling changes the number of workers between a minimum and a maximum.",
    "objective": "1.2"
  },
  {
    "id": 427,
    "text": "How is Databricks compute usage measured for billing?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "By lines of code run"
      },
      {
        "letter": "B",
        "text": "By number of tables read"
      },
      {
        "letter": "C",
        "text": "By number of notebooks"
      },
      {
        "letter": "D",
        "text": "In Databricks Units (DBUs)"
      }
    ],
    "correctAnswer": "D",
    "explanation": "DBUs measure processing. Classic compute also has separate cloud provider charges.",
    "objective": "1.2"
  },
  {
    "id": 428,
    "text": "Which statement about serverless compute is true?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It runs in your own cloud account's network"
      },
      {
        "letter": "B",
        "text": "Databricks manages the infrastructure and scaling"
      },
      {
        "letter": "C",
        "text": "You choose the worker type and Databricks scales it"
      },
      {
        "letter": "D",
        "text": "It runs only SQL, so Python needs classic compute"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Serverless removes cluster setup, sizing and upgrades.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/choose-compute"
  },
  {
    "id": 429,
    "text": "Which compute should run a pipeline that still depends on the legacy Hive metastore?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Classic pipeline compute"
      },
      {
        "letter": "B",
        "text": "A serverless SQL warehouse"
      },
      {
        "letter": "C",
        "text": "Serverless pipeline compute"
      },
      {
        "letter": "D",
        "text": "A classic SQL warehouse"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Classic pipeline compute covers features that serverless does not support, including the legacy Hive metastore.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/choose-compute"
  },
  {
    "id": 430,
    "text": "A user can attach notebooks to a cluster but cannot restart it. Which permission do they have?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "CAN RESTART"
      },
      {
        "letter": "B",
        "text": "MANAGE"
      },
      {
        "letter": "C",
        "text": "CAN ATTACH TO"
      },
      {
        "letter": "D",
        "text": "CAN MANAGE"
      }
    ],
    "correctAnswer": "C",
    "explanation": "CAN ATTACH TO allows attaching and viewing metrics. Starting and restarting need CAN RESTART.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/use-compute"
  },
  {
    "id": 431,
    "text": "Dashboard queries queue at 9 AM every day. Which warehouse type responds fastest to that spike?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Classic"
      },
      {
        "letter": "B",
        "text": "Serverless"
      },
      {
        "letter": "C",
        "text": "All types scale at the same speed"
      },
      {
        "letter": "D",
        "text": "Pro"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Serverless warehouses autoscale rapidly when queries queue.",
    "objective": "1.2",
    "source": "https://docs.databricks.com/aws/en/compute/sql-warehouse/warehouse-types"
  },
  {
    "id": 432,
    "text": "Which pattern processes only the data that arrived since the last run?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Incremental ingestion"
      },
      {
        "letter": "B",
        "text": "Full overwrite"
      },
      {
        "letter": "C",
        "text": "Full batch reload"
      },
      {
        "letter": "D",
        "text": "Cross join"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Incremental ingestion tracks progress and skips data it has already loaded.",
    "objective": "2.1"
  },
  {
    "id": 433,
    "text": "An analyst has one small CSV on a laptop and needs it as a table once. What is the simplest option?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Set up a JDBC connection"
      },
      {
        "letter": "B",
        "text": "Create a Lakeflow Connect gateway"
      },
      {
        "letter": "C",
        "text": "Upload the file in the workspace UI"
      },
      {
        "letter": "D",
        "text": "Build an Auto Loader stream"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The upload UI suits one-time local files.",
    "objective": "2.1"
  },
  {
    "id": 434,
    "text": "Which source name does Auto Loader use in spark.readStream.format()?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "cloudFiles"
      },
      {
        "letter": "B",
        "text": "autoLoader"
      },
      {
        "letter": "C",
        "text": "delta"
      },
      {
        "letter": "D",
        "text": "binaryFile"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Auto Loader is a Structured Streaming source called cloudFiles.",
    "objective": "2.1",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/options"
  },
  {
    "id": 435,
    "text": "Which COPY INTO clause checks the data without loading it?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "DRY RUN"
      },
      {
        "letter": "B",
        "text": "VALIDATE"
      },
      {
        "letter": "C",
        "text": "PATTERN"
      },
      {
        "letter": "D",
        "text": "FILES"
      }
    ],
    "correctAnswer": "B",
    "explanation": "VALIDATE checks parsing, schema match and constraints, and writes nothing.",
    "objective": "2.2",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  {
    "id": 436,
    "text": "Which option makes COPY INTO load files again, even if they were loaded before?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "VALIDATE ALL"
      },
      {
        "letter": "B",
        "text": "FORMAT_OPTIONS ('header' = 'true')"
      },
      {
        "letter": "C",
        "text": "COPY_OPTIONS ('force' = 'true')"
      },
      {
        "letter": "D",
        "text": "COPY_OPTIONS ('mergeSchema' = 'true')"
      }
    ],
    "correctAnswer": "C",
    "explanation": "force turns off the tracking that skips loaded files. It can create duplicates.",
    "objective": "2.2",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  {
    "id": 437,
    "text": "New files contain an extra column. Which COPY_OPTIONS setting lets the table schema evolve?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "'mergeSchema' = 'true'"
      },
      {
        "letter": "B",
        "text": "'inferSchema' = 'false'"
      },
      {
        "letter": "C",
        "text": "'force' = 'true'"
      },
      {
        "letter": "D",
        "text": "'rescue' = 'true'"
      }
    ],
    "correctAnswer": "A",
    "explanation": "mergeSchema defaults to false.",
    "objective": "2.2",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  {
    "id": 438,
    "text": "A COPY INTO statement should load only files that match 2026-12-*.json. Which clause does this?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "FILEFORMAT"
      },
      {
        "letter": "B",
        "text": "PATTERN"
      },
      {
        "letter": "C",
        "text": "VALIDATE"
      },
      {
        "letter": "D",
        "text": "BY POSITION"
      }
    ],
    "correctAnswer": "B",
    "explanation": "PATTERN accepts a glob. It cannot be combined with FILES.",
    "objective": "2.2",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  {
    "id": 439,
    "text": "Which file format can COPY INTO load?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "AVRO"
      },
      {
        "letter": "B",
        "text": "XLSX"
      },
      {
        "letter": "C",
        "text": "PPTX"
      },
      {
        "letter": "D",
        "text": "SQLITE"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Supported formats include CSV, JSON, AVRO, ORC, PARQUET, TEXT and BINARYFILE.",
    "objective": "2.2",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into"
  },
  {
    "id": 440,
    "text": "Where does Lakeflow Connect store credentials for a source?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "In the checkpoint folder"
      },
      {
        "letter": "B",
        "text": "In the destination table properties"
      },
      {
        "letter": "C",
        "text": "In a Unity Catalog connection"
      },
      {
        "letter": "D",
        "text": "In the notebook"
      }
    ],
    "correctAnswer": "C",
    "explanation": "A connection is a Unity Catalog object that holds the source authentication.",
    "objective": "2.4",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/"
  },
  {
    "id": 441,
    "text": "Which connector type uses an ingestion gateway?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Streaming connectors such as Kafka"
      },
      {
        "letter": "B",
        "text": "SaaS connectors such as Salesforce"
      },
      {
        "letter": "C",
        "text": "Database connectors that use change data capture"
      },
      {
        "letter": "D",
        "text": "File connectors such as SharePoint and Google Drive"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The gateway captures database changes. The other types read through the ingestion pipeline.",
    "objective": "2.4",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/"
  },
  {
    "id": 442,
    "text": "A team cannot turn on change data capture in a source database. Which managed option can still load it incrementally?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Auto Loader in directory listing mode"
      },
      {
        "letter": "B",
        "text": "COPY INTO pointed at the database server"
      },
      {
        "letter": "C",
        "text": "A CDC connector with a larger ingestion gateway"
      },
      {
        "letter": "D",
        "text": "A query-based connector with a cursor column"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Query-based connectors read the source directly and need no gateway or staging volume.",
    "objective": "2.4",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/query-based-overview"
  },
  {
    "id": 443,
    "text": "What happens on the first run of a managed ingestion pipeline?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It creates empty tables and waits for changes"
      },
      {
        "letter": "B",
        "text": "It loads a sample and asks you to approve it"
      },
      {
        "letter": "C",
        "text": "It loads only rows created after setup"
      },
      {
        "letter": "D",
        "text": "It loads all selected data, then tracks changes"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Later runs load only changes when the source supports it.",
    "objective": "2.4",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/"
  },
  {
    "id": 444,
    "text": "What kind of table does a managed ingestion pipeline write to?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Streaming tables"
      },
      {
        "letter": "B",
        "text": "External CSV tables"
      },
      {
        "letter": "C",
        "text": "Temporary views"
      },
      {
        "letter": "D",
        "text": "Materialized views only"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Destination tables are streaming tables governed by Unity Catalog.",
    "objective": "2.4",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/"
  },
  {
    "id": 445,
    "text": "A user must create an ingestion pipeline from an existing Salesforce connection. Which privilege on the connection do they need?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "EXECUTE"
      },
      {
        "letter": "B",
        "text": "MODIFY"
      },
      {
        "letter": "C",
        "text": "USE CONNECTION"
      },
      {
        "letter": "D",
        "text": "READ VOLUME"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Users with USE CONNECTION can create managed pipelines from that source.",
    "objective": "2.4",
    "source": "https://docs.databricks.com/aws/en/connect/managed-ingestion"
  },
  {
    "id": 446,
    "text": "Which compute do managed ingestion pipelines use by default?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "All-purpose clusters"
      },
      {
        "letter": "B",
        "text": "Serverless"
      },
      {
        "letter": "C",
        "text": "The driver node only"
      },
      {
        "letter": "D",
        "text": "A classic SQL warehouse"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Managed pipelines run on serverless compute by default.",
    "objective": "2.4",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/"
  },
  {
    "id": 447,
    "text": "How should a notebook get the password for a JDBC source?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "From a comment in the notebook"
      },
      {
        "letter": "B",
        "text": "From a secret scope"
      },
      {
        "letter": "C",
        "text": "From the job name"
      },
      {
        "letter": "D",
        "text": "From a table that everyone can read"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Secrets keep credentials out of code and output.",
    "objective": "2.5"
  },
  {
    "id": 448,
    "text": "A notebook calls a REST API every hour and lands the JSON in a volume. What should schedule it?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A row filter"
      },
      {
        "letter": "B",
        "text": "A SQL warehouse"
      },
      {
        "letter": "C",
        "text": "A Git folder"
      },
      {
        "letter": "D",
        "text": "A Lakeflow Job"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Custom ingestion code is usually orchestrated with Lakeflow Jobs.",
    "objective": "2.5",
    "source": "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf"
  },
  {
    "id": 449,
    "text": "A pipeline must ingest millions of small files with a changing schema. Which tool fits best?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Auto Loader"
      },
      {
        "letter": "B",
        "text": "COPY INTO"
      },
      {
        "letter": "C",
        "text": "A JDBC read"
      },
      {
        "letter": "D",
        "text": "The upload UI"
      }
    ],
    "correctAnswer": "A",
    "explanation": "COPY INTO suits thousands of files. Auto Loader scales to millions and handles schema evolution.",
    "objective": "2.6",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/copy-into/tutorial-notebook"
  },
  {
    "id": 450,
    "text": "A team wants to query a PostgreSQL database without copying its data. What should they use?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "COPY INTO"
      },
      {
        "letter": "B",
        "text": "Lakehouse Federation"
      },
      {
        "letter": "C",
        "text": "Auto Loader"
      },
      {
        "letter": "D",
        "text": "Lakeflow Connect"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Federation queries the external source in place. Lakeflow Connect moves the data.",
    "objective": "2.6",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/faq"
  },
  {
    "id": 451,
    "text": "Which source option makes Auto Loader read PDFs as raw content?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "cloudFiles.schemaEvolutionMode set to rescue"
      },
      {
        "letter": "B",
        "text": "cloudFiles.format set to text with one row per file"
      },
      {
        "letter": "C",
        "text": "cloudFiles.inferColumnTypes set to true"
      },
      {
        "letter": "D",
        "text": "cloudFiles.format set to binaryFile"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The binaryFile format reads each file's content and metadata.",
    "objective": "2.7",
    "source": "https://docs.databricks.com/aws/en/ingestion/sharepoint"
  },
  {
    "id": 452,
    "text": "JSON records change shape constantly and no fixed schema is practical. Which type should the bronze column use?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ARRAY<INT>"
      },
      {
        "letter": "B",
        "text": "DECIMAL"
      },
      {
        "letter": "C",
        "text": "DATE"
      },
      {
        "letter": "D",
        "text": "VARIANT"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Databricks suggests VARIANT for unpredictable schemas. Structured columns are faster to query.",
    "objective": "2.7",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/best-practices"
  },
  {
    "id": 453,
    "text": "Which expression reads the city field from a JSON string column called payload?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "payload[address][city] AS JSON"
      },
      {
        "letter": "B",
        "text": "payload:address.city"
      },
      {
        "letter": "C",
        "text": "payload->city"
      },
      {
        "letter": "D",
        "text": "explode(payload)"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The colon operator extracts fields from a JSON string.",
    "objective": "2.7"
  },
  {
    "id": 454,
    "text": "What is the default of spark.sql.shuffle.partitions on classic compute?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "1,000"
      },
      {
        "letter": "B",
        "text": "8"
      },
      {
        "letter": "C",
        "text": "200"
      },
      {
        "letter": "D",
        "text": "auto"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The default is 200 on classic compute, and auto on serverless.",
    "objective": "3.5",
    "source": "https://docs.databricks.com/aws/en/optimizations/aqe"
  },
  {
    "id": 455,
    "text": "A job calls collect() on a very large DataFrame and fails with an out of memory error. Which resource ran out?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Checkpoint storage"
      },
      {
        "letter": "B",
        "text": "Shuffle partitions"
      },
      {
        "letter": "C",
        "text": "Executor disk"
      },
      {
        "letter": "D",
        "text": "Driver memory"
      }
    ],
    "correctAnswer": "D",
    "explanation": "collect() brings every row to the driver.",
    "objective": "3.5"
  },
  {
    "id": 456,
    "text": "An engineer changes a shuffle setting. What should they do next?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Run the same workload again and compare the metrics"
      },
      {
        "letter": "B",
        "text": "Change three more settings, then compare them together"
      },
      {
        "letter": "C",
        "text": "Raise driver and executor memory as well to be safe"
      },
      {
        "letter": "D",
        "text": "Keep the change if the query plan looks shorter"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The exam guide asks you to measure performance again after each change.",
    "objective": "3.5",
    "source": "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf"
  },
  {
    "id": 457,
    "text": "Which statement about spark.default.parallelism is correct?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It sets the broadcast size limit"
      },
      {
        "letter": "B",
        "text": "It applies to RDD operations"
      },
      {
        "letter": "C",
        "text": "It sets DataFrame join partitions"
      },
      {
        "letter": "D",
        "text": "It controls driver memory"
      }
    ],
    "correctAnswer": "B",
    "explanation": "DataFrame and SQL shuffles use spark.sql.shuffle.partitions.",
    "objective": "3.5"
  },
  {
    "id": 458,
    "text": "Adaptive query execution finds many tiny partitions after a shuffle. What does it do?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Combines them into fewer partitions"
      },
      {
        "letter": "B",
        "text": "Moves them to the driver"
      },
      {
        "letter": "C",
        "text": "Splits them further"
      },
      {
        "letter": "D",
        "text": "Writes them to the source table"
      }
    ],
    "correctAnswer": "A",
    "explanation": "AQE coalesces small partitions at runtime.",
    "objective": "3.5",
    "source": "https://docs.databricks.com/aws/en/optimizations/aqe"
  },
  {
    "id": 459,
    "text": "Which object stores no data and runs its query each time it is read?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A managed table"
      },
      {
        "letter": "B",
        "text": "A materialized view"
      },
      {
        "letter": "C",
        "text": "A view"
      },
      {
        "letter": "D",
        "text": "A streaming table"
      }
    ],
    "correctAnswer": "C",
    "explanation": "A view saves only the query.",
    "objective": "3.6",
    "source": "https://docs.databricks.com/aws/en/data-engineering/tables-views"
  },
  {
    "id": 460,
    "text": "New events are only ever appended, and each must be processed once with low latency. Which object fits?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A materialized view"
      },
      {
        "letter": "B",
        "text": "A streaming table"
      },
      {
        "letter": "C",
        "text": "A temporary view"
      },
      {
        "letter": "D",
        "text": "A view"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Streaming tables process each input row once.",
    "objective": "3.6",
    "source": "https://docs.databricks.com/aws/en/data-engineering/tables-views"
  },
  {
    "id": 461,
    "text": "A pipeline must stop as soon as a record breaks a critical rule. Which SQL does this?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "WHERE id IS NOT NULL"
      },
      {
        "letter": "B",
        "text": "EXPECT (id IS NOT NULL) ON VIOLATION DROP ROW"
      },
      {
        "letter": "C",
        "text": "EXPECT (id IS NOT NULL)"
      },
      {
        "letter": "D",
        "text": "EXPECT (id IS NOT NULL) ON VIOLATION FAIL UPDATE"
      }
    ],
    "correctAnswer": "D",
    "explanation": "FAIL UPDATE stops the update. With no action, the bad row is kept and counted.",
    "objective": "3.7",
    "source": "https://docs.databricks.com/aws/en/ldp/expectations"
  },
  {
    "id": 462,
    "text": "Invalid rows must be kept in a separate table for review. How is this done in a pipeline?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Write a second table that uses the opposite condition"
      },
      {
        "letter": "B",
        "text": "Use expect_or_drop and read the rows from the event log"
      },
      {
        "letter": "C",
        "text": "Use the expect_or_quarantine decorator on the table"
      },
      {
        "letter": "D",
        "text": "Use expect_or_fail and rerun with the bad rows removed"
      }
    ],
    "correctAnswer": "A",
    "explanation": "There is no built-in quarantine action. You route the bad rows yourself.",
    "objective": "3.7",
    "source": "https://docs.databricks.com/aws/en/ldp/expectations"
  },
  {
    "id": 463,
    "text": "Which Run if option runs a task only when every dependency failed?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "None failed"
      },
      {
        "letter": "B",
        "text": "All failed"
      },
      {
        "letter": "C",
        "text": "At least one failed"
      },
      {
        "letter": "D",
        "text": "All done"
      }
    ],
    "correctAnswer": "B",
    "explanation": "All failed needs every upstream task to fail.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  {
    "id": 464,
    "text": "Task C depends on A and B. A succeeds and B is skipped. Which Run if option still lets C run?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "All failed"
      },
      {
        "letter": "B",
        "text": "At least one failed"
      },
      {
        "letter": "C",
        "text": "None failed"
      },
      {
        "letter": "D",
        "text": "All succeeded"
      }
    ],
    "correctAnswer": "C",
    "explanation": "None failed needs no failures and at least one task that ran.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  {
    "id": 465,
    "text": "What is the default Run if condition for a dependent task?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "All done"
      },
      {
        "letter": "B",
        "text": "At least one succeeded"
      },
      {
        "letter": "C",
        "text": "None failed"
      },
      {
        "letter": "D",
        "text": "All succeeded"
      }
    ],
    "correctAnswer": "D",
    "explanation": "If the condition is not met, the task is marked Upstream failed.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  {
    "id": 466,
    "text": "An alert task should run when any of five upstream tasks fails. Which option fits?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "None failed"
      },
      {
        "letter": "B",
        "text": "All done"
      },
      {
        "letter": "C",
        "text": "At least one failed"
      },
      {
        "letter": "D",
        "text": "All failed"
      }
    ],
    "correctAnswer": "C",
    "explanation": "At least one failed runs when one or more dependencies fail.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  {
    "id": 467,
    "text": "Which operators can an If/else condition task use?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "==, !=, >, >=, < and <="
      },
      {
        "letter": "B",
        "text": "AND, OR and NOT only"
      },
      {
        "letter": "C",
        "text": "LIKE and IN"
      },
      {
        "letter": "D",
        "text": "Only == and !="
      }
    ],
    "correctAnswer": "A",
    "explanation": "If/else compares two values with these six operators.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/control-flow"
  },
  {
    "id": 468,
    "text": "Which values can an If/else condition use?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Task values, job parameters and dynamic values"
      },
      {
        "letter": "B",
        "text": "Task values only, set by a Python notebook"
      },
      {
        "letter": "C",
        "text": "Table contents, read directly by the condition"
      },
      {
        "letter": "D",
        "text": "Job parameters only, set before the run starts"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Conditions can reference results from earlier tasks and run context.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/control-flow"
  },
  {
    "id": 469,
    "text": "Which code saves a value for later tasks in the same job?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "spark.conf.set(\"job.taskValues.n\", \"5\")"
      },
      {
        "letter": "B",
        "text": "dbutils.widgets.text(name=\"n\", defaultValue=\"5\")"
      },
      {
        "letter": "C",
        "text": "dbutils.jobs.taskValues.set(key=\"n\", value=5)"
      },
      {
        "letter": "D",
        "text": "dbutils.jobs.taskValues.get(taskKey=\"n\", key=5)"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Task values pass small results between tasks.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/task-values"
  },
  {
    "id": 470,
    "text": "Which notebook language can call dbutils.jobs.taskValues.set()?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "SQL"
      },
      {
        "letter": "B",
        "text": "Python"
      },
      {
        "letter": "C",
        "text": "R"
      },
      {
        "letter": "D",
        "text": "Any language"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The functions work only in Python. Other tasks can read the values with dynamic references.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/task-values"
  },
  {
    "id": 471,
    "text": "How does a task parameter reference the value n set by a task named count?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "{{tasks.count.output.n}}"
      },
      {
        "letter": "B",
        "text": "${tasks.count.values.n}"
      },
      {
        "letter": "C",
        "text": "{{job.parameters.count.n}}"
      },
      {
        "letter": "D",
        "text": "{{tasks.count.values.n}}"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Dynamic value references use double braces.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/dynamic-value-references"
  },
  {
    "id": 472,
    "text": "What format does the Inputs field of a For each task expect?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A CSV file"
      },
      {
        "letter": "B",
        "text": "A JSON array"
      },
      {
        "letter": "C",
        "text": "A single string without brackets"
      },
      {
        "letter": "D",
        "text": "A YAML file"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Each element of the array goes to one iteration.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/gcp/en/jobs/tasks/for-each"
  },
  {
    "id": 473,
    "text": "A For each task in the UI runs its iterations one at a time. Which setting makes them run in parallel?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Retries"
      },
      {
        "letter": "B",
        "text": "Timeout"
      },
      {
        "letter": "C",
        "text": "Concurrency"
      },
      {
        "letter": "D",
        "text": "Run if"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The default concurrency in the UI is 1.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/gcp/en/jobs/tasks/for-each"
  },
  {
    "id": 474,
    "text": "Can a For each task contain another For each task?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No"
      },
      {
        "letter": "B",
        "text": "Yes, but only in SQL"
      },
      {
        "letter": "C",
        "text": "Yes, up to 10 levels"
      },
      {
        "letter": "D",
        "text": "Only on serverless"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The nested task can be any standard type except another For each.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/gcp/en/jobs/tasks/for-each"
  },
  {
    "id": 475,
    "text": "A task calls an external service that sometimes returns a temporary error. What should be configured?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A row filter"
      },
      {
        "letter": "B",
        "text": "A second trigger"
      },
      {
        "letter": "C",
        "text": "A larger driver"
      },
      {
        "letter": "D",
        "text": "Retries on the task"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Retries rerun a failed task up to the number you set.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/control-flow"
  },
  {
    "id": 476,
    "text": "A task sometimes hangs and never finishes. Which setting ends it?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Timeout"
      },
      {
        "letter": "B",
        "text": "Retries"
      },
      {
        "letter": "C",
        "text": "Concurrency"
      },
      {
        "letter": "D",
        "text": "Wait after last change"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A timeout sets the maximum completion time for a task.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/configure-task"
  },
  {
    "id": 477,
    "text": "A team wants to skip one task for a week and keep its settings. What should they do?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Disable the task"
      },
      {
        "letter": "B",
        "text": "Remove its cluster"
      },
      {
        "letter": "C",
        "text": "Delete the task"
      },
      {
        "letter": "D",
        "text": "Set its timeout to 0"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A disabled task is skipped but keeps its configuration and run history.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/control-flow"
  },
  {
    "id": 478,
    "text": "A parent task is disabled. Its child uses Run if: All done. Does the child run?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No, a disabled parent counts as a failure"
      },
      {
        "letter": "B",
        "text": "Yes, a disabled parent counts as done"
      },
      {
        "letter": "C",
        "text": "No, a disabled parent blocks its children"
      },
      {
        "letter": "D",
        "text": "Only if another parent task succeeded"
      }
    ],
    "correctAnswer": "B",
    "explanation": "All done treats a disabled parent as done.",
    "objective": "4.1",
    "source": "https://docs.databricks.com/aws/en/jobs/disabled-tasks"
  },
  {
    "id": 479,
    "text": "What does a job's DAG show?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The Spark stages that each query runs"
      },
      {
        "letter": "B",
        "text": "The privileges each task needs to run"
      },
      {
        "letter": "C",
        "text": "Tasks and the order they depend on each other"
      },
      {
        "letter": "D",
        "text": "The lineage between source and target tables"
      }
    ],
    "correctAnswer": "C",
    "explanation": "A directed acyclic graph shows tasks and dependencies, with no loops.",
    "objective": "4.2",
    "source": "https://docs.databricks.com/aws/en/jobs/"
  },
  {
    "id": 480,
    "text": "Which compute does Databricks recommend for a notebook task?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The control plane"
      },
      {
        "letter": "B",
        "text": "All-purpose compute"
      },
      {
        "letter": "C",
        "text": "A classic SQL warehouse"
      },
      {
        "letter": "D",
        "text": "Serverless jobs compute"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Serverless is the recommended option for notebook tasks.",
    "objective": "4.2",
    "source": "https://docs.databricks.com/aws/en/jobs/compute"
  },
  {
    "id": 481,
    "text": "Which compute does a SQL query task use?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Jobs compute"
      },
      {
        "letter": "B",
        "text": "A SQL warehouse"
      },
      {
        "letter": "C",
        "text": "An instance pool"
      },
      {
        "letter": "D",
        "text": "Pipeline compute"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SQL tasks run on a SQL warehouse.",
    "objective": "4.2",
    "source": "https://docs.databricks.com/aws/en/compute/choose-compute"
  },
  {
    "id": 482,
    "text": "Which compute is required for a Spark Submit task?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Classic jobs compute"
      },
      {
        "letter": "B",
        "text": "Classic all-purpose compute"
      },
      {
        "letter": "C",
        "text": "A serverless SQL warehouse"
      },
      {
        "letter": "D",
        "text": "Serverless jobs compute"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Spark Submit supports only classic jobs compute.",
    "objective": "4.2",
    "source": "https://docs.databricks.com/aws/en/jobs/compute"
  },
  {
    "id": 483,
    "text": "A job must refresh a dashboard after a table loads. How should it be set up?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Two jobs scheduled at the same time"
      },
      {
        "letter": "B",
        "text": "A dashboard task that depends on the load task"
      },
      {
        "letter": "C",
        "text": "A For each task that loops over the dashboard"
      },
      {
        "letter": "D",
        "text": "A dashboard task with no dependency and more retries"
      }
    ],
    "correctAnswer": "B",
    "explanation": "A dependency makes the refresh wait for the load.",
    "objective": "4.2",
    "source": "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf"
  },
  {
    "id": 484,
    "text": "A job should run a declarative pipeline before a notebook. Which task type runs the pipeline?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "If/else condition"
      },
      {
        "letter": "B",
        "text": "Pipeline"
      },
      {
        "letter": "C",
        "text": "Spark Submit"
      },
      {
        "letter": "D",
        "text": "Dashboard"
      }
    ],
    "correctAnswer": "B",
    "explanation": "A pipeline task runs a pipeline as one step in the job.",
    "objective": "4.2",
    "source": "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf"
  },
  {
    "id": 485,
    "text": "Can tasks in one job use different compute?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No, all tasks share one cluster"
      },
      {
        "letter": "B",
        "text": "Only if they use SQL"
      },
      {
        "letter": "C",
        "text": "Yes, compute is set per task"
      },
      {
        "letter": "D",
        "text": "Only in development mode"
      }
    ],
    "correctAnswer": "C",
    "explanation": "You can choose serverless or classic for each task, or share compute across tasks.",
    "objective": "4.2",
    "source": "https://docs.databricks.com/aws/en/jobs/compute"
  },
  {
    "id": 486,
    "text": "Where do you set a value that every task in the job can use at run time?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Job parameters"
      },
      {
        "letter": "B",
        "text": "Compute tags"
      },
      {
        "letter": "C",
        "text": "Git settings"
      },
      {
        "letter": "D",
        "text": "Table properties"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Job parameters are pushed to the job's tasks automatically.",
    "objective": "4.2",
    "source": "https://docs.databricks.com/aws/en/jobs/"
  },
  {
    "id": 487,
    "text": "Where can a file arrival trigger watch for files?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A Delta table's transaction log folder"
      },
      {
        "letter": "B",
        "text": "Any S3 path, registered or not"
      },
      {
        "letter": "C",
        "text": "The managed storage location of a schema"
      },
      {
        "letter": "D",
        "text": "A Unity Catalog volume or external location"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The trigger watches the root or a subpath. Managed locations are not allowed.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/gcp/en/jobs/file-arrival-triggers"
  },
  {
    "id": 488,
    "text": "About how often do file arrival triggers check for new files?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Once an hour"
      },
      {
        "letter": "B",
        "text": "Every minute"
      },
      {
        "letter": "C",
        "text": "Every second"
      },
      {
        "letter": "D",
        "text": "Every 15 minutes"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Triggers make a best effort to check every minute.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/gcp/en/jobs/file-arrival-triggers"
  },
  {
    "id": 489,
    "text": "A file is overwritten with the same name in a monitored folder. Does the file arrival trigger normally start a run?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Yes, after 10 minutes"
      },
      {
        "letter": "B",
        "text": "Yes, always"
      },
      {
        "letter": "C",
        "text": "No, only new files count"
      },
      {
        "letter": "D",
        "text": "Only on Sundays"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Overwriting a file with the same name does not normally trigger a run.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/gcp/en/jobs/file-arrival-triggers"
  },
  {
    "id": 490,
    "text": "Does a file arrival trigger include files in subfolders?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Yes, it checks them recursively"
      },
      {
        "letter": "B",
        "text": "Only when the path includes a * wildcard"
      },
      {
        "letter": "C",
        "text": "No, only the top folder is checked"
      },
      {
        "letter": "D",
        "text": "Only when each subfolder has its own trigger"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Subdirectories are checked recursively. Wildcards are not allowed in the path.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/gcp/en/jobs/file-arrival-triggers"
  },
  {
    "id": 491,
    "text": "Runs start too often because files arrive constantly. Which option limits runs to one every 15 minutes?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Maximum retries"
      },
      {
        "letter": "B",
        "text": "Task timeout"
      },
      {
        "letter": "C",
        "text": "Wait after last change"
      },
      {
        "letter": "D",
        "text": "Minimum time between triggers"
      }
    ],
    "correctAnswer": "D",
    "explanation": "This option acts as a cooldown between runs.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/gcp/en/jobs/file-arrival-triggers"
  },
  {
    "id": 492,
    "text": "A job must run only after all three source tables have been updated. How should the table update trigger be set?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Any table is updated"
      },
      {
        "letter": "B",
        "text": "All tables are updated"
      },
      {
        "letter": "C",
        "text": "Continuous"
      },
      {
        "letter": "D",
        "text": "Three scheduled triggers"
      }
    ],
    "correctAnswer": "B",
    "explanation": "A trigger that monitors several tables can wait for all of them or for any one.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/gcp/en/jobs/trigger-table-update"
  },
  {
    "id": 493,
    "text": "Which privilege must the job's Run as identity have on tables monitored by a table update trigger?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "MODIFY"
      },
      {
        "letter": "B",
        "text": "CREATE TABLE"
      },
      {
        "letter": "C",
        "text": "MANAGE"
      },
      {
        "letter": "D",
        "text": "SELECT"
      }
    ],
    "correctAnswer": "D",
    "explanation": "It also needs USE CATALOG and USE SCHEMA. Without SELECT, the job does not run.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/gcp/en/jobs/trigger-table-update"
  },
  {
    "id": 494,
    "text": "What does a continuous trigger do?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Starts a new run when the last one ends"
      },
      {
        "letter": "B",
        "text": "Runs many copies at the same time"
      },
      {
        "letter": "C",
        "text": "Runs only when files arrive"
      },
      {
        "letter": "D",
        "text": "Runs once a day"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The job is always running, and a failed run is retried automatically.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  {
    "id": 495,
    "text": "Can a continuous trigger be combined with a schedule on the same job?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Yes, up to five triggers"
      },
      {
        "letter": "B",
        "text": "Only with file arrival"
      },
      {
        "letter": "C",
        "text": "No"
      },
      {
        "letter": "D",
        "text": "Only on classic compute"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Other trigger types can be combined, up to five per job.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  {
    "id": 496,
    "text": "What happens to a running job when its schedule is paused?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The active run finishes and one more run starts"
      },
      {
        "letter": "B",
        "text": "The active run is cancelled right away"
      },
      {
        "letter": "C",
        "text": "The active run finishes and no new runs start"
      },
      {
        "letter": "D",
        "text": "The active run pauses and resumes with the schedule"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Pausing affects only future runs.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  {
    "id": 497,
    "text": "A job is still running when its next scheduled run is due. With default settings, how many runs can be active?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Five"
      },
      {
        "letter": "B",
        "text": "Two"
      },
      {
        "letter": "C",
        "text": "No limit"
      },
      {
        "letter": "D",
        "text": "One"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Maximum concurrent runs defaults to 1.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/aws/en/jobs/configure-job"
  },
  {
    "id": 498,
    "text": "Which schedule expression does Databricks use for 8 AM every day?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "@daily 8"
      },
      {
        "letter": "B",
        "text": "0 0 8 * * ?"
      },
      {
        "letter": "C",
        "text": "0 8 * * *"
      },
      {
        "letter": "D",
        "text": "8:00 daily"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks uses Quartz cron, which begins with seconds.",
    "objective": "4.3",
    "source": "https://docs.databricks.com/gcp/en/dev-tools/bundles/examples"
  },
  {
    "id": 499,
    "text": "A finance report must go out at 6:00 AM each weekday. Which trigger fits?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "File arrival"
      },
      {
        "letter": "B",
        "text": "Table update"
      },
      {
        "letter": "C",
        "text": "Scheduled"
      },
      {
        "letter": "D",
        "text": "Continuous"
      }
    ],
    "correctAnswer": "C",
    "explanation": "A fixed clock time calls for a schedule.",
    "objective": "4.4",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  {
    "id": 500,
    "text": "A scheduled job often runs before its source table is ready. What is the best change?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Increase retries to 10"
      },
      {
        "letter": "B",
        "text": "Add more workers"
      },
      {
        "letter": "C",
        "text": "Schedule it twice"
      },
      {
        "letter": "D",
        "text": "Use a table update trigger"
      }
    ],
    "correctAnswer": "D",
    "explanation": "A data-driven trigger starts the job when the data is ready.",
    "objective": "4.4",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  {
    "id": 501,
    "text": "What is the main advantage of a file arrival trigger over a job that polls every 5 minutes?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It starts the job before the file finishes uploading"
      },
      {
        "letter": "B",
        "text": "It works without Unity Catalog storage"
      },
      {
        "letter": "C",
        "text": "It removes duplicate rows before the job starts"
      },
      {
        "letter": "D",
        "text": "No runs or compute when nothing has arrived"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The trigger checks storage without a running cluster.",
    "objective": "4.4",
    "source": "https://docs.databricks.com/gcp/en/jobs/file-arrival-triggers"
  },
  {
    "id": 502,
    "text": "Data arrives nonstop and must be processed within seconds. Which trigger fits?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Continuous"
      },
      {
        "letter": "B",
        "text": "Manual"
      },
      {
        "letter": "C",
        "text": "Scheduled hourly"
      },
      {
        "letter": "D",
        "text": "Table update with a one-hour wait"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A continuous job keeps processing without waiting for a schedule.",
    "objective": "4.4",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers"
  },
  {
    "id": 503,
    "text": "What must you enter before you can commit and push from a Git folder?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A commit message"
      },
      {
        "letter": "B",
        "text": "A target name"
      },
      {
        "letter": "C",
        "text": "A cluster name"
      },
      {
        "letter": "D",
        "text": "A job ID"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The commit message is required.",
    "objective": "5.1",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    "id": 504,
    "text": "You lack permission to push to the main branch. What is the correct way to submit your change?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Reset your folder, then commit to main again"
      },
      {
        "letter": "B",
        "text": "Force push your commits to the main branch"
      },
      {
        "letter": "C",
        "text": "Create a branch, push it and open a pull request"
      },
      {
        "letter": "D",
        "text": "Edit the main branch in the production Git folder"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The pull request is created in your Git provider.",
    "objective": "5.1",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    "id": 505,
    "text": "How should several developers work on the same repository in Databricks?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Each uses their own Git folder and branch"
      },
      {
        "letter": "B",
        "text": "All share one Git folder and branch"
      },
      {
        "letter": "C",
        "text": "Each emails notebooks to the owner"
      },
      {
        "letter": "D",
        "text": "Only one developer may clone it"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Databricks recommends separate folders, and only one user running Git operations per folder.",
    "objective": "5.1",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    "id": 506,
    "text": "A colleague merged changes to the branch you are using. How do you get them in your Git folder?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Deploy"
      },
      {
        "letter": "B",
        "text": "Push"
      },
      {
        "letter": "C",
        "text": "Pull"
      },
      {
        "letter": "D",
        "text": "Commit"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Pull brings remote changes into your folder. It also clears notebook state.",
    "objective": "5.1",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    "id": 507,
    "text": "A merge in a Git folder reports conflicts. What are the choices for each file?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Fix the conflict only in the Git provider"
      },
      {
        "letter": "B",
        "text": "Accept all incoming changes, with no other option"
      },
      {
        "letter": "C",
        "text": "Delete the Git folder and clone it again"
      },
      {
        "letter": "D",
        "text": "Edit it, keep current changes or take incoming changes"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Conflicts can be resolved in the workspace UI. You can also abort the merge.",
    "objective": "5.1",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    "id": 508,
    "text": "Which Git folder operation discards local and remote commits, so it should be used with care?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Clone"
      },
      {
        "letter": "B",
        "text": "Reset"
      },
      {
        "letter": "C",
        "text": "Commit"
      },
      {
        "letter": "D",
        "text": "Pull"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Reset works like git reset --hard followed by a force push.",
    "objective": "5.1",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    "id": 509,
    "text": "Why does Databricks suggest merge rather than rebase for Git beginners?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Rebase works only in SQL"
      },
      {
        "letter": "B",
        "text": "Rebase deletes the repository"
      },
      {
        "letter": "C",
        "text": "Merge is faster on large clusters"
      },
      {
        "letter": "D",
        "text": "Merge does not need a force push"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Rebase rewrites history and force pushes, which can affect others.",
    "objective": "5.1",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    "id": 510,
    "text": "What was the earlier name of Databricks Git folders?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Delta Live Tables"
      },
      {
        "letter": "B",
        "text": "Databricks Workflows"
      },
      {
        "letter": "C",
        "text": "Databricks Asset Bundles"
      },
      {
        "letter": "D",
        "text": "Databricks Repos"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The exam guide uses the current name, Git folders.",
    "objective": "5.1",
    "source": "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf"
  },
  {
    "id": 511,
    "text": "What happens to uncommitted changes when you switch branches in a Git folder?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "They move to the trash"
      },
      {
        "letter": "B",
        "text": "They are always deleted"
      },
      {
        "letter": "C",
        "text": "They carry over unless they conflict"
      },
      {
        "letter": "D",
        "text": "They are committed automatically"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Commit first to avoid surprises. Assets missing from the new branch can be removed.",
    "objective": "5.1",
    "source": "https://docs.databricks.com/aws/en/repos/git-operations-with-repos"
  },
  {
    "id": 512,
    "text": "Which file is the main configuration file of a bundle?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "databricks.yml"
      },
      {
        "letter": "B",
        "text": "package.json"
      },
      {
        "letter": "C",
        "text": "bundle.cfg"
      },
      {
        "letter": "D",
        "text": "requirements.txt"
      }
    ],
    "correctAnswer": "A",
    "explanation": "databricks.yml defines the bundle, its variables, resources and targets.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/ldp/convert-to-dab"
  },
  {
    "id": 513,
    "text": "How do you reference a bundle variable named catalog in the configuration?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "$catalog"
      },
      {
        "letter": "B",
        "text": "${var.catalog}"
      },
      {
        "letter": "C",
        "text": "%(catalog)s"
      },
      {
        "letter": "D",
        "text": "{{var.catalog}}"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Bundle variables use the ${var.name} form.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  {
    "id": 514,
    "text": "Which environment variable sets the bundle variable region?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "VAR_BUNDLE_region"
      },
      {
        "letter": "B",
        "text": "BUNDLE_VAR_region"
      },
      {
        "letter": "C",
        "text": "DATABRICKS_region"
      },
      {
        "letter": "D",
        "text": "TARGET_region"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The prefix is BUNDLE_VAR_ followed by the variable name.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  {
    "id": 515,
    "text": "A variable has a default and a value in variable-overrides.json. No flag or environment variable is set. Which value wins?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Neither, because the two values conflict"
      },
      {
        "letter": "B",
        "text": "The default at the top of databricks.yml"
      },
      {
        "letter": "C",
        "text": "The value from the last successful deployment"
      },
      {
        "letter": "D",
        "text": "The value in variable-overrides.json"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The file ranks below --var and environment variables, but above target values and defaults.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  {
    "id": 516,
    "text": "Top-level workspace settings and a target set different values for the same key. Which applies when deploying to that target?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Both values are merged as a list"
      },
      {
        "letter": "B",
        "text": "The top-level value"
      },
      {
        "letter": "C",
        "text": "The older value"
      },
      {
        "letter": "D",
        "text": "The target's value"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Target settings take precedence over top-level settings.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/reference"
  },
  {
    "id": 517,
    "text": "When are bundle variables resolved?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "When the job run ends"
      },
      {
        "letter": "B",
        "text": "At each task retry"
      },
      {
        "letter": "C",
        "text": "At deployment"
      },
      {
        "letter": "D",
        "text": "When the notebook is opened"
      }
    ],
    "correctAnswer": "C",
    "explanation": "To change a value at run time, use a job parameter.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/job-parameters"
  },
  {
    "id": 518,
    "text": "A staging target needs a smaller cluster than prod. Where should the difference go?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "In a second databricks.yml for staging"
      },
      {
        "letter": "B",
        "text": "In an override under the staging target"
      },
      {
        "letter": "C",
        "text": "In an if statement inside the notebook"
      },
      {
        "letter": "D",
        "text": "In the top-level resources, after each release"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Overrides keep one codebase with settings per environment.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/reference"
  },
  {
    "id": 519,
    "text": "What does ${bundle.target} return?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The Git branch being deployed"
      },
      {
        "letter": "B",
        "text": "The host name of the target workspace"
      },
      {
        "letter": "C",
        "text": "The name of the target being deployed"
      },
      {
        "letter": "D",
        "text": "The run ID of the deployed job"
      }
    ],
    "correctAnswer": "C",
    "explanation": "It is a substitution, often used in paths and names.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables"
  },
  {
    "id": 520,
    "text": "A developer runs databricks bundle deploy without -t. Which target is used?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "None, so it always fails"
      },
      {
        "letter": "B",
        "text": "The default target"
      },
      {
        "letter": "C",
        "text": "The production target"
      },
      {
        "letter": "D",
        "text": "Every target"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The CLI uses the target marked as default in the configuration.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 521,
    "text": "Which prefix does development mode add to deployed resource names?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "[bundle]"
      },
      {
        "letter": "B",
        "text": "[test]"
      },
      {
        "letter": "C",
        "text": "[dev username]"
      },
      {
        "letter": "D",
        "text": "[prod username]"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The prefix keeps personal deployments apart.",
    "objective": "5.3",
    "source": "https://docs.databricks.com/aws/en/ldp/convert-to-dab"
  },
  {
    "id": 522,
    "text": "What does development mode do to schedules and triggers?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Pauses them"
      },
      {
        "letter": "B",
        "text": "Deletes them"
      },
      {
        "letter": "C",
        "text": "Moves them to production"
      },
      {
        "letter": "D",
        "text": "Runs them every minute"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Paused schedules stop test deployments from running on their own.",
    "objective": "5.3",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/deployment-modes"
  },
  {
    "id": 523,
    "text": "How should a production bundle target run its jobs?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "As the developer who deployed last"
      },
      {
        "letter": "B",
        "text": "As the metastore owner"
      },
      {
        "letter": "C",
        "text": "As any workspace user"
      },
      {
        "letter": "D",
        "text": "As a service principal, set with run_as"
      }
    ],
    "correctAnswer": "D",
    "explanation": "A service principal does not depend on one person's account.",
    "objective": "5.3",
    "source": "https://docs.databricks.com/aws/en/ldp/convert-to-dab"
  },
  {
    "id": 524,
    "text": "What can a bundle deploy?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Clusters and SQL warehouses only"
      },
      {
        "letter": "B",
        "text": "Notebooks and files, but not jobs"
      },
      {
        "letter": "C",
        "text": "Jobs, pipelines and other workspace resources"
      },
      {
        "letter": "D",
        "text": "Jobs, but not pipelines or dashboards"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Bundles package code with the resources that run it.",
    "objective": "5.3",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 525,
    "text": "An existing job was built in the UI. The team wants a bundle to manage that same job without creating a new one. Which command links them?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "databricks bundle deployment bind"
      },
      {
        "letter": "B",
        "text": "databricks bundle deploy --force"
      },
      {
        "letter": "C",
        "text": "databricks bundle sync --full"
      },
      {
        "letter": "D",
        "text": "databricks bundle generate job --watch"
      }
    ],
    "correctAnswer": "A",
    "explanation": "bind connects a bundle resource to an existing workspace resource.",
    "objective": "5.3",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 526,
    "text": "What is the main benefit of deploying the same bundle to staging and then production?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Production inherits the staging data and permissions"
      },
      {
        "letter": "B",
        "text": "Production gets the code and configuration already tested"
      },
      {
        "letter": "C",
        "text": "Production runs with development mode safeguards"
      },
      {
        "letter": "D",
        "text": "Production skips validation, so it deploys faster"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Only target values differ between the two deployments.",
    "objective": "5.3",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/faqs"
  },
  {
    "id": 527,
    "text": "Which command creates a new bundle from a template?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "databricks bundle init"
      },
      {
        "letter": "B",
        "text": "databricks bundle start"
      },
      {
        "letter": "C",
        "text": "databricks bundle generate"
      },
      {
        "letter": "D",
        "text": "databricks bundle new"
      }
    ],
    "correctAnswer": "A",
    "explanation": "init creates the project from a default, local or Git template.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 528,
    "text": "Which command shows what a deployment would create, change or delete, without changing anything?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "databricks bundle run"
      },
      {
        "letter": "B",
        "text": "databricks bundle destroy"
      },
      {
        "letter": "C",
        "text": "databricks bundle plan"
      },
      {
        "letter": "D",
        "text": "databricks bundle sync"
      }
    ],
    "correctAnswer": "C",
    "explanation": "plan previews the deployment. validate checks the configuration.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 529,
    "text": "Which command starts a deployed job named daily_load?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "databricks bundle open daily_load"
      },
      {
        "letter": "B",
        "text": "databricks bundle validate daily_load"
      },
      {
        "letter": "C",
        "text": "databricks bundle run daily_load"
      },
      {
        "letter": "D",
        "text": "databricks bundle deploy daily_load"
      }
    ],
    "correctAnswer": "C",
    "explanation": "deploy only creates or updates the job.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 530,
    "text": "Which command permanently removes the resources a bundle deployed?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "databricks bundle reset"
      },
      {
        "letter": "B",
        "text": "databricks bundle destroy"
      },
      {
        "letter": "C",
        "text": "databricks bundle clean"
      },
      {
        "letter": "D",
        "text": "databricks bundle unbind"
      }
    ],
    "correctAnswer": "B",
    "explanation": "destroy deletes deployed jobs, pipelines and artifacts, and cannot be undone.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 531,
    "text": "Which command writes bundle configuration from a job that already exists in the workspace?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "databricks bundle init job"
      },
      {
        "letter": "B",
        "text": "databricks bundle generate job"
      },
      {
        "letter": "C",
        "text": "databricks bundle validate job"
      },
      {
        "letter": "D",
        "text": "databricks bundle summary"
      }
    ],
    "correctAnswer": "B",
    "explanation": "generate creates configuration files from existing resources.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 532,
    "text": "Which command lists a bundle's deployed resources with links to the workspace?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "databricks bundle sync"
      },
      {
        "letter": "B",
        "text": "databricks bundle summary"
      },
      {
        "letter": "C",
        "text": "databricks bundle plan"
      },
      {
        "letter": "D",
        "text": "databricks bundle init"
      }
    ],
    "correctAnswer": "B",
    "explanation": "summary shows the bundle's identity and resources.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 533,
    "text": "What is a sensible order of steps in a CI/CD pipeline?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Deploy to staging, validate, deploy to production, test"
      },
      {
        "letter": "B",
        "text": "Deploy to production, test, validate, deploy to staging"
      },
      {
        "letter": "C",
        "text": "Test in production, validate, deploy to staging"
      },
      {
        "letter": "D",
        "text": "Validate, deploy to staging, test, deploy to production"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Validation comes first, and production comes last.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/faqs"
  },
  {
    "id": 534,
    "text": "What should run on every pull request before a merge?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "bundle destroy, then bundle deploy"
      },
      {
        "letter": "B",
        "text": "bundle run against the production target"
      },
      {
        "letter": "C",
        "text": "A production deployment with --force"
      },
      {
        "letter": "D",
        "text": "Unit tests and bundle validate"
      }
    ],
    "correctAnswer": "D",
    "explanation": "These checks catch errors without touching production.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/ldp/convert-to-dab"
  },
  {
    "id": 535,
    "text": "How should a GitHub Actions workflow authenticate to Databricks, according to the documented example?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "With OIDC, not a stored token"
      },
      {
        "letter": "B",
        "text": "With no authentication"
      },
      {
        "letter": "C",
        "text": "With a token committed to the repo"
      },
      {
        "letter": "D",
        "text": "With a personal password in the YAML"
      }
    ],
    "correctAnswer": "A",
    "explanation": "OIDC avoids keeping a long-lived secret.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/ldp/convert-to-dab"
  },
  {
    "id": 536,
    "text": "What does the flag -t prod do in databricks bundle deploy -t prod?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Turns on test mode"
      },
      {
        "letter": "B",
        "text": "Sets a timeout"
      },
      {
        "letter": "C",
        "text": "Names the bundle"
      },
      {
        "letter": "D",
        "text": "Selects the prod target"
      }
    ],
    "correctAnswer": "D",
    "explanation": "-t is short for --target.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 537,
    "text": "Which tool lets a CI/CD server deploy bundles without using the workspace UI?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The Databricks CLI"
      },
      {
        "letter": "B",
        "text": "The Spark UI"
      },
      {
        "letter": "C",
        "text": "Catalog Explorer"
      },
      {
        "letter": "D",
        "text": "The Git dialog"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The CLI runs the same bundle commands in automation.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 538,
    "text": "A deployment fails because the current Git branch does not match the branch set for the target. What does this check prevent?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Deploying the wrong code to that target"
      },
      {
        "letter": "B",
        "text": "Two people deploying at the same time"
      },
      {
        "letter": "C",
        "text": "Deploying while a job run is active"
      },
      {
        "letter": "D",
        "text": "Deploying a bundle with unused variables"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The check can be overridden with --force, which should be rare in production.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 539,
    "text": "A bundle deploys successfully, but the job has not run. Why?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "deploy runs the job only in development mode"
      },
      {
        "letter": "B",
        "text": "deploy creates the job but does not start it"
      },
      {
        "letter": "C",
        "text": "deploy starts the job only when -t is omitted"
      },
      {
        "letter": "D",
        "text": "The job needs bundle validate before its first run"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Use bundle run, a schedule or a trigger to start it.",
    "objective": "5.4",
    "source": "https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands"
  },
  {
    "id": 540,
    "text": "Where should values that differ between environments be kept?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "In target variables"
      },
      {
        "letter": "B",
        "text": "In table comments"
      },
      {
        "letter": "C",
        "text": "In separate Git repositories"
      },
      {
        "letter": "D",
        "text": "Hard-coded in each notebook"
      }
    ],
    "correctAnswer": "A",
    "explanation": "One codebase then serves every environment.",
    "objective": "5.2",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/faqs"
  },
  {
    "id": 541,
    "text": "A job took 10 minutes last month and takes 40 now. Where do you compare its past run times first?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The Git folder history"
      },
      {
        "letter": "B",
        "text": "The job's run history"
      },
      {
        "letter": "C",
        "text": "Catalog Explorer permissions"
      },
      {
        "letter": "D",
        "text": "The table's lineage"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Run history shows durations over time, so you can see when the change began.",
    "objective": "6.1",
    "source": "https://docs.databricks.com/aws/en/jobs/monitor"
  },
  {
    "id": 542,
    "text": "How long does Databricks keep job run history in the UI?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "30 days"
      },
      {
        "letter": "B",
        "text": "1 year"
      },
      {
        "letter": "C",
        "text": "7 days"
      },
      {
        "letter": "D",
        "text": "60 days"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Export results if you need them for longer.",
    "objective": "6.1",
    "source": "https://docs.databricks.com/aws/en/jobs/monitor"
  },
  {
    "id": 543,
    "text": "Which view shows the result of each task across many runs of one job?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The Git dialog"
      },
      {
        "letter": "B",
        "text": "The Spark UI storage tab"
      },
      {
        "letter": "C",
        "text": "The schema browser"
      },
      {
        "letter": "D",
        "text": "The matrix view"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The matrix view helps you spot a task that fails or slows repeatedly.",
    "objective": "6.1",
    "source": "https://docs.databricks.com/aws/en/jobs/repair-job-failures"
  },
  {
    "id": 544,
    "text": "A team wants a warning when a run takes longer than usual, without stopping it. What should they set?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A lower maximum number of concurrent runs"
      },
      {
        "letter": "B",
        "text": "A timeout equal to the usual run time"
      },
      {
        "letter": "C",
        "text": "An expected duration threshold with a notification"
      },
      {
        "letter": "D",
        "text": "A retry policy with one extra attempt"
      }
    ],
    "correctAnswer": "C",
    "explanation": "A duration threshold can warn you. A timeout stops the run.",
    "objective": "6.1",
    "source": "https://docs.databricks.com/aws/en/jobs/configure-job"
  },
  {
    "id": 545,
    "text": "Which system schema holds job run data for reports across the whole account?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "system.lakeflow"
      },
      {
        "letter": "B",
        "text": "system.access"
      },
      {
        "letter": "C",
        "text": "information_schema"
      },
      {
        "letter": "D",
        "text": "system.storage"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Tables such as job_run_timeline support trend and cost reports.",
    "objective": "6.1",
    "source": "https://docs.databricks.com/aws/en/admin/system-tables/jobs"
  },
  {
    "id": 546,
    "text": "Task 4 shows Upstream failed. What should you check first?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The cluster's R version"
      },
      {
        "letter": "B",
        "text": "Task 4's code"
      },
      {
        "letter": "C",
        "text": "The earlier task that failed"
      },
      {
        "letter": "D",
        "text": "The table comments"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Task 4 never ran. The cause is upstream.",
    "objective": "6.2",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if"
  },
  {
    "id": 547,
    "text": "Two of nine tasks failed in a long job. How can you rerun without repeating the successful tasks?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Delete the job"
      },
      {
        "letter": "B",
        "text": "Start a new full run"
      },
      {
        "letter": "C",
        "text": "Repair the run"
      },
      {
        "letter": "D",
        "text": "Increase the timeout"
      }
    ],
    "correctAnswer": "C",
    "explanation": "A repair reruns only the failed and skipped tasks.",
    "objective": "6.2",
    "source": "https://docs.databricks.com/aws/en/jobs/repair-job-failures"
  },
  {
    "id": 548,
    "text": "Before repairing a run, why check whether its tasks are idempotent?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Repairs need a new cluster type"
      },
      {
        "letter": "B",
        "text": "A rerun could write duplicate data"
      },
      {
        "letter": "C",
        "text": "Repairs remove permissions"
      },
      {
        "letter": "D",
        "text": "Repairs delete the job"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Overwrite or merge is safer than append when a task may run twice.",
    "objective": "6.2",
    "source": "https://docs.databricks.com/aws/en/jobs/repair-job-failures"
  },
  {
    "id": 549,
    "text": "A task's status is Skipped. What does this usually mean?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It reached its timeout and was stopped"
      },
      {
        "letter": "B",
        "text": "It ran, but its output was discarded"
      },
      {
        "letter": "C",
        "text": "It failed and used all its retries"
      },
      {
        "letter": "D",
        "text": "Its condition was not met, so it did not run"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Skipped tasks never executed.",
    "objective": "6.2",
    "source": "https://docs.databricks.com/api/jobs/v2/repair"
  },
  {
    "id": 550,
    "text": "How can a team hear about a failed job without watching the UI?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Set up failure notifications"
      },
      {
        "letter": "B",
        "text": "Turn on Photon"
      },
      {
        "letter": "C",
        "text": "Raise the shuffle partitions"
      },
      {
        "letter": "D",
        "text": "Add a row filter"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Jobs can notify by email or through other tools.",
    "objective": "6.2",
    "source": "https://docs.databricks.com/aws/en/jobs/"
  },
  {
    "id": 551,
    "text": "Where do you find the error message for a failed notebook task?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "In the DESCRIBE HISTORY result of the table"
      },
      {
        "letter": "B",
        "text": "On the task run details page"
      },
      {
        "letter": "C",
        "text": "In the output of databricks bundle summary"
      },
      {
        "letter": "D",
        "text": "In the job's schedule and trigger settings"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The page shows the task's output and logs.",
    "objective": "6.2",
    "source": "https://docs.databricks.com/aws/en/jobs/repair-job-failures"
  },
  {
    "id": 552,
    "text": "Which part of a Spark stage page helps you compare the longest task with the others?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Summary Metrics"
      },
      {
        "letter": "B",
        "text": "Associated permissions"
      },
      {
        "letter": "C",
        "text": "Table lineage"
      },
      {
        "letter": "D",
        "text": "The SQL editor"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Compare the maximum duration with the 75th percentile.",
    "objective": "6.3",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  {
    "id": 553,
    "text": "What does spill mean in a Spark stage?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Spark ran low on memory and wrote data to disk"
      },
      {
        "letter": "B",
        "text": "Spark lost an executor and recomputed its tasks"
      },
      {
        "letter": "C",
        "text": "Spark cached the result on disk for later reuse"
      },
      {
        "letter": "D",
        "text": "Spark wrote the final output to cloud storage"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Spill is common in shuffles and slows the stage.",
    "objective": "6.3",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  {
    "id": 554,
    "text": "A stage shows heavy spill during a join. Which change is a good first step?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Turn off adaptive query execution for the job"
      },
      {
        "letter": "B",
        "text": "Set the shuffle partitions to 1 to avoid the shuffle"
      },
      {
        "letter": "C",
        "text": "Let Spark choose the number of shuffle partitions with auto"
      },
      {
        "letter": "D",
        "text": "Raise spark.default.parallelism for the join"
      }
    ],
    "correctAnswer": "C",
    "explanation": "More, smaller partitions need less memory each.",
    "objective": "6.3",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  {
    "id": 555,
    "text": "AQE does not fix the skew in a groupBy on one very common key. What can help?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Raising the driver memory and retrying"
      },
      {
        "letter": "B",
        "text": "Salting the key and aggregating in two steps"
      },
      {
        "letter": "C",
        "text": "Lowering the number of shuffle partitions"
      },
      {
        "letter": "D",
        "text": "Adding a broadcast hint to the aggregation"
      }
    ],
    "correctAnswer": "B",
    "explanation": "AQE handles skew in some joins, not in this aggregation.",
    "objective": "6.3",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  {
    "id": 556,
    "text": "Which join type does AQE never optimize for skew?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It optimizes all joins"
      },
      {
        "letter": "B",
        "text": "Sort merge join"
      },
      {
        "letter": "C",
        "text": "Shuffle hash join"
      },
      {
        "letter": "D",
        "text": "Broadcast join"
      }
    ],
    "correctAnswer": "D",
    "explanation": "AQE splits skewed partitions in sort merge and shuffle hash joins.",
    "objective": "6.3",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  },
  {
    "id": 557,
    "text": "A long stage has only one task. Which cause is likely?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Too many small input files"
      },
      {
        "letter": "B",
        "text": "A window function without PARTITION BY"
      },
      {
        "letter": "C",
        "text": "A cluster with too many workers"
      },
      {
        "letter": "D",
        "text": "Too many shuffle partitions"
      }
    ],
    "correctAnswer": "B",
    "explanation": "All rows go to one partition, so adding workers does not help.",
    "objective": "6.3",
    "source": "https://docs.databricks.com/gcp/en/optimizations/spark-ui-guide/one-spark-task"
  },
  {
    "id": 558,
    "text": "A long stage has no skew or spill. What should you check next?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Input, output and shuffle volumes"
      },
      {
        "letter": "B",
        "text": "The size of the driver's log files"
      },
      {
        "letter": "C",
        "text": "The number of notebooks attached"
      },
      {
        "letter": "D",
        "text": "The version of Databricks Runtime"
      }
    ],
    "correctAnswer": "A",
    "explanation": "High I/O is the next possible cause in the Spark UI guide.",
    "objective": "6.3",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/"
  },
  {
    "id": 559,
    "text": "A query reads tens of thousands of tiny files and is slow. What is the best fix?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Add a row filter"
      },
      {
        "letter": "B",
        "text": "Compact the files with OPTIMIZE"
      },
      {
        "letter": "C",
        "text": "Increase driver memory"
      },
      {
        "letter": "D",
        "text": "Lower the broadcast threshold"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Predictive optimization can do this automatically on managed tables.",
    "objective": "6.3",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/slow-spark-stage-low-io"
  },
  {
    "id": 560,
    "text": "Which operation moves data between executors and often dominates run time?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Shuffle"
      },
      {
        "letter": "B",
        "text": "Filter"
      },
      {
        "letter": "C",
        "text": "Projection"
      },
      {
        "letter": "D",
        "text": "Rename"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Joins, aggregations and sorts often need a shuffle.",
    "objective": "6.3"
  },
  {
    "id": 561,
    "text": "How many liquid clustering keys can a table have?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "No limit"
      },
      {
        "letter": "B",
        "text": "Up to 4"
      },
      {
        "letter": "C",
        "text": "Only 1"
      },
      {
        "letter": "D",
        "text": "Up to 32"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Choose the columns that queries filter on most.",
    "objective": "6.4",
    "source": "https://docs.databricks.com/aws/en/tables/clustering"
  },
  {
    "id": 562,
    "text": "Which statement lets Databricks choose the clustering keys?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ALTER TABLE t CLUSTER BY NONE"
      },
      {
        "letter": "B",
        "text": "ALTER TABLE t CLUSTER BY AUTO"
      },
      {
        "letter": "C",
        "text": "OPTIMIZE t ZORDER BY (id)"
      },
      {
        "letter": "D",
        "text": "ALTER TABLE t PARTITION BY AUTO"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Automatic clustering needs predictive optimization.",
    "objective": "6.4",
    "source": "https://docs.databricks.com/aws/en/tables/automatic-liquid-clustering"
  },
  {
    "id": 563,
    "text": "Which can be combined with liquid clustering on the same table?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Predictive optimization"
      },
      {
        "letter": "B",
        "text": "Hive-style partitioning"
      },
      {
        "letter": "C",
        "text": "ZORDER"
      },
      {
        "letter": "D",
        "text": "Both partitioning and ZORDER"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Clustering is not compatible with partitioning or ZORDER.",
    "objective": "6.4",
    "source": "https://docs.databricks.com/aws/en/tables/clustering"
  },
  {
    "id": 564,
    "text": "Clustering keys were changed on a large table. Which command reorganizes all existing data?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ANALYZE TABLE t"
      },
      {
        "letter": "B",
        "text": "DESCRIBE HISTORY t"
      },
      {
        "letter": "C",
        "text": "OPTIMIZE t FULL"
      },
      {
        "letter": "D",
        "text": "VACUUM t"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Without FULL, old data is not reorganized under the new keys.",
    "objective": "6.4",
    "source": "https://docs.databricks.com/aws/en/tables/clustering"
  },
  {
    "id": 565,
    "text": "Which table benefits most from liquid clustering?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A temporary view over a large Delta table"
      },
      {
        "letter": "B",
        "text": "A table that is already partitioned by date"
      },
      {
        "letter": "C",
        "text": "A fast-growing table filtered on a high-cardinality column"
      },
      {
        "letter": "D",
        "text": "A small lookup table that is always read in full"
      }
    ],
    "correctAnswer": "C",
    "explanation": "It also suits skewed data and changing query patterns.",
    "objective": "6.4",
    "source": "https://docs.databricks.com/aws/en/tables/clustering"
  },
  {
    "id": 566,
    "text": "What does predictive optimization remove the need for?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Setting a retention period for old files"
      },
      {
        "letter": "B",
        "text": "Choosing between managed and external tables"
      },
      {
        "letter": "C",
        "text": "Scheduling OPTIMIZE and VACUUM jobs yourself"
      },
      {
        "letter": "D",
        "text": "Granting MODIFY to the users who write data"
      }
    ],
    "correctAnswer": "C",
    "explanation": "It runs maintenance on managed tables automatically.",
    "objective": "6.4",
    "source": "https://docs.databricks.com/aws/en/optimizations/predictive-optimization"
  },
  {
    "id": 567,
    "text": "Which statement turns off predictive optimization for one schema?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ALTER SCHEMA s CLUSTER BY NONE"
      },
      {
        "letter": "B",
        "text": "ALTER SCHEMA s SET PREDICTIVE OPTIMIZATION = NONE"
      },
      {
        "letter": "C",
        "text": "OPTIMIZE SCHEMA s DISABLE AUTO"
      },
      {
        "letter": "D",
        "text": "ALTER SCHEMA s DISABLE PREDICTIVE OPTIMIZATION"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Settings are inherited from the account down, and each level can override them.",
    "objective": "6.4",
    "source": "https://docs.databricks.com/aws/en/optimizations/predictive-optimization"
  },
  {
    "id": 568,
    "text": "A team runs predictive optimization but an external table is never optimized. Why?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "It runs only on tables larger than 1 TB"
      },
      {
        "letter": "B",
        "text": "It needs a schedule on each external table"
      },
      {
        "letter": "C",
        "text": "It needs ZORDER columns to be set first"
      },
      {
        "letter": "D",
        "text": "It covers only Unity Catalog managed tables"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Convert the table to managed, or maintain it yourself.",
    "objective": "6.4",
    "source": "https://docs.databricks.com/aws/en/optimizations/predictive-optimization"
  },
  {
    "id": 569,
    "text": "A classic cluster terminates while starting. Where do you find the error code?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The compute event log"
      },
      {
        "letter": "B",
        "text": "The bundle summary"
      },
      {
        "letter": "C",
        "text": "The table history"
      },
      {
        "letter": "D",
        "text": "The Spark SQL tab"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The event log records launch and termination reasons.",
    "objective": "6.5",
    "source": "https://docs.databricks.com/aws/en/compute/troubleshooting/cluster-error-codes"
  },
  {
    "id": 570,
    "text": "A cluster fails with a cloud quota exceeded error. What fixes it?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Lower the automatic termination time"
      },
      {
        "letter": "B",
        "text": "Give the user CAN MANAGE on the cluster"
      },
      {
        "letter": "C",
        "text": "Restart the cluster with a newer runtime"
      },
      {
        "letter": "D",
        "text": "Request a higher quota or free up resources"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The account has reached its limit for that resource type.",
    "objective": "6.5",
    "source": "https://docs.databricks.com/aws/en/compute/troubleshooting/cluster-error-codes"
  },
  {
    "id": 571,
    "text": "A cluster stops with INIT_SCRIPT_FAILURE. What should you check first?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The table's clustering keys"
      },
      {
        "letter": "B",
        "text": "The job's schedule"
      },
      {
        "letter": "C",
        "text": "The init script's logs"
      },
      {
        "letter": "D",
        "text": "The Git commit message"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The script failed to load or exited with an error.",
    "objective": "6.5",
    "source": "https://docs.databricks.com/aws/en/compute/troubleshooting/cluster-error-codes"
  },
  {
    "id": 572,
    "text": "A production job fails when the cloud provider takes back spot instances. What is the best change?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Use on-demand instances, or serverless"
      },
      {
        "letter": "B",
        "text": "Turn off automatic termination"
      },
      {
        "letter": "C",
        "text": "Use a larger number of spot instances"
      },
      {
        "letter": "D",
        "text": "Raise the task timeout to 24 hours"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Databricks advises on-demand instances for production, plus retries.",
    "objective": "6.5",
    "source": "https://docs.databricks.com/aws/en/compute/troubleshooting/cluster-error-codes"
  },
  {
    "id": 573,
    "text": "The cloud provider has no capacity for the chosen instance type. What should you try?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A newer version of Databricks Runtime"
      },
      {
        "letter": "B",
        "text": "Another instance type or availability zone"
      },
      {
        "letter": "C",
        "text": "A different access mode"
      },
      {
        "letter": "D",
        "text": "A longer automatic termination period"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Flexible node types can also help.",
    "objective": "6.5",
    "source": "https://docs.databricks.com/aws/en/compute/troubleshooting/cluster-error-codes"
  },
  {
    "id": 574,
    "text": "A package installed on the cluster and a different version installed with %pip conflict. Which one does the notebook import?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The cluster version"
      },
      {
        "letter": "B",
        "text": "Neither, so it fails"
      },
      {
        "letter": "C",
        "text": "The runtime version"
      },
      {
        "letter": "D",
        "text": "The %pip version"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Notebook-scoped libraries take precedence over compute-scoped and built-in ones.",
    "objective": "6.5",
    "source": "https://docs.databricks.com/aws/en/libraries/"
  },
  {
    "id": 575,
    "text": "Why does Databricks advise against installing libraries with init scripts?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "They run only after the first notebook command"
      },
      {
        "letter": "B",
        "text": "They are not supported on classic compute"
      },
      {
        "letter": "C",
        "text": "They can cause conflicts that are hard to predict"
      },
      {
        "letter": "D",
        "text": "They can install only R packages, not Python"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Use compute policies, %pip or an environment instead.",
    "objective": "6.5",
    "source": "https://docs.databricks.com/aws/en/compute/cluster-config-best-practices"
  },
  {
    "id": 576,
    "text": "Executors are lost with memory errors in a stage that uses a Python UDF. Which change can help most?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Broadcast the UDF's input table"
      },
      {
        "letter": "B",
        "text": "Coalesce the data to one partition first"
      },
      {
        "letter": "C",
        "text": "Raise the driver memory for the UDF"
      },
      {
        "letter": "D",
        "text": "Replace the UDF with native functions"
      }
    ],
    "correctAnswer": "D",
    "explanation": "A UDF may load a whole partition into memory. Repartitioning first can also help.",
    "objective": "6.5",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/spark-memory-issues"
  },
  {
    "id": 577,
    "text": "The driver fails right after toPandas() on a large DataFrame. What is the best fix?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Reduce the data, or keep the work in Spark"
      },
      {
        "letter": "B",
        "text": "Cache the DataFrame before the call"
      },
      {
        "letter": "C",
        "text": "Add more executors to share the rows"
      },
      {
        "letter": "D",
        "text": "Raise the number of shuffle partitions"
      }
    ],
    "correctAnswer": "A",
    "explanation": "toPandas() loads every row into driver memory.",
    "objective": "6.5"
  },
  {
    "id": 578,
    "text": "Which statement creates an external table?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "CREATE TABLE t (id INT) USING DELTA"
      },
      {
        "letter": "B",
        "text": "CREATE EXTERNAL VIEW t AS SELECT * FROM src"
      },
      {
        "letter": "C",
        "text": "CREATE TABLE t (id INT) LOCATION 's3://bucket/path'"
      },
      {
        "letter": "D",
        "text": "CREATE TABLE t (id INT) CLUSTER BY (id)"
      }
    ],
    "correctAnswer": "C",
    "explanation": "LOCATION makes the table external. The path must be in a registered external location.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/tables/external"
  },
  {
    "id": 579,
    "text": "Which table type does Databricks recommend by default?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Managed"
      },
      {
        "letter": "B",
        "text": "Foreign"
      },
      {
        "letter": "C",
        "text": "External"
      },
      {
        "letter": "D",
        "text": "Temporary"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Unity Catalog handles storage and optimization for managed tables.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/tables/managed"
  },
  {
    "id": 580,
    "text": "A managed table is dropped by mistake. What recovers it the next day?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "UNDROP TABLE"
      },
      {
        "letter": "B",
        "text": "SET MANAGED"
      },
      {
        "letter": "C",
        "text": "VACUUM"
      },
      {
        "letter": "D",
        "text": "OPTIMIZE FULL"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Dropped tables can be recovered for 7 days by default.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-undrop-table"
  },
  {
    "id": 581,
    "text": "What happens to a dropped managed table's files after the recovery period?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "They stay there forever"
      },
      {
        "letter": "B",
        "text": "They move to the metastore"
      },
      {
        "letter": "C",
        "text": "They are deleted from cloud storage"
      },
      {
        "letter": "D",
        "text": "They become an external table"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Deletion runs in the background once the period ends.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/tables/managed"
  },
  {
    "id": 582,
    "text": "Existing JSON files must be registered as a table without converting them. Which table type fits?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Managed"
      },
      {
        "letter": "B",
        "text": "External"
      },
      {
        "letter": "C",
        "text": "Materialized view"
      },
      {
        "letter": "D",
        "text": "Streaming"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Managed tables do not support raw JSON as their storage format.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/tables/external"
  },
  {
    "id": 583,
    "text": "Which privilege is needed on an external location to create an external table there?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "CREATE EXTERNAL TABLE"
      },
      {
        "letter": "B",
        "text": "EXTERNAL USE SCHEMA"
      },
      {
        "letter": "C",
        "text": "CREATE MANAGED STORAGE"
      },
      {
        "letter": "D",
        "text": "READ VOLUME"
      }
    ],
    "correctAnswer": "A",
    "explanation": "You also need USE CATALOG, USE SCHEMA and CREATE TABLE.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/tables/external"
  },
  {
    "id": 584,
    "text": "Who can drop a table in Unity Catalog?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Its owner, or someone with MANAGE"
      },
      {
        "letter": "B",
        "text": "Anyone with MODIFY on the table"
      },
      {
        "letter": "C",
        "text": "Only the metastore admin"
      },
      {
        "letter": "D",
        "text": "Anyone with ALL PRIVILEGES on it"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Dropping also needs access to the parent catalog and schema.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/tables/managed"
  },
  {
    "id": 585,
    "text": "An analyst tries to read a managed table by its storage path. What should they do instead?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Register the path as an external location"
      },
      {
        "letter": "B",
        "text": "Use the catalog, schema and table name"
      },
      {
        "letter": "C",
        "text": "Ask for READ FILES on the path"
      },
      {
        "letter": "D",
        "text": "Create an external table on the same path"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Path-based access to managed tables is not supported.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/tables/managed"
  },
  {
    "id": 586,
    "text": "Within how many days can a converted external table be rolled back with UNSET MANAGED?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "1"
      },
      {
        "letter": "B",
        "text": "7"
      },
      {
        "letter": "C",
        "text": "14"
      },
      {
        "letter": "D",
        "text": "90"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The original files are kept for 14 days to allow the rollback.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/tables/convert-to-managed"
  },
  {
    "id": 587,
    "text": "Which format must an external table use before SET MANAGED can convert it?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "JSON"
      },
      {
        "letter": "B",
        "text": "Delta Lake"
      },
      {
        "letter": "C",
        "text": "ORC"
      },
      {
        "letter": "D",
        "text": "CSV"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The command converts Delta tables.",
    "objective": "7.1",
    "source": "https://docs.databricks.com/aws/en/tables/convert-to-managed"
  },
  {
    "id": 588,
    "text": "Which statement lets a group add, change and delete rows in a table?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "GRANT MODIFY ON TABLE t TO `g`"
      },
      {
        "letter": "B",
        "text": "GRANT EXECUTE ON TABLE t TO `g`"
      },
      {
        "letter": "C",
        "text": "GRANT BROWSE ON TABLE t TO `g`"
      },
      {
        "letter": "D",
        "text": "GRANT SELECT ON TABLE t TO `g`"
      }
    ],
    "correctAnswer": "A",
    "explanation": "MODIFY covers inserts, updates and deletes.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference"
  },
  {
    "id": 589,
    "text": "Users should find tables and see their descriptions, but not read any data. Which privilege fits?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "USE SCHEMA"
      },
      {
        "letter": "B",
        "text": "MODIFY"
      },
      {
        "letter": "C",
        "text": "SELECT"
      },
      {
        "letter": "D",
        "text": "BROWSE"
      }
    ],
    "correctAnswer": "D",
    "explanation": "BROWSE shows metadata without data access.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference"
  },
  {
    "id": 590,
    "text": "What does USE SCHEMA allow by itself?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "New tables can be created in the schema"
      },
      {
        "letter": "B",
        "text": "Every table in the schema can be read"
      },
      {
        "letter": "C",
        "text": "Every view can be read, but no tables"
      },
      {
        "letter": "D",
        "text": "Nothing in the schema can be read with it alone"
      }
    ],
    "correctAnswer": "D",
    "explanation": "It is a usage privilege. Users also need a privilege such as SELECT.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference"
  },
  {
    "id": 591,
    "text": "Which privilege does ALL PRIVILEGES leave out?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "MANAGE"
      },
      {
        "letter": "B",
        "text": "CREATE TABLE"
      },
      {
        "letter": "C",
        "text": "MODIFY"
      },
      {
        "letter": "D",
        "text": "SELECT"
      }
    ],
    "correctAnswer": "A",
    "explanation": "MANAGE must be granted separately.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference"
  },
  {
    "id": 592,
    "text": "A user has MANAGE on a table but not SELECT. What is true?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "They can read the table because MANAGE includes SELECT"
      },
      {
        "letter": "B",
        "text": "They can drop the table but cannot change grants"
      },
      {
        "letter": "C",
        "text": "They can see metadata only, like BROWSE"
      },
      {
        "letter": "D",
        "text": "They can grant privileges, including to themselves"
      }
    ],
    "correctAnswer": "D",
    "explanation": "MANAGE does not include data access, but its holder can grant it.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts"
  },
  {
    "id": 593,
    "text": "An engineer must create tables in main.sales. Besides USE CATALOG and USE SCHEMA, what do they need?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "CREATE CATALOG on the metastore"
      },
      {
        "letter": "B",
        "text": "EXECUTE on the schema"
      },
      {
        "letter": "C",
        "text": "CREATE TABLE on the schema"
      },
      {
        "letter": "D",
        "text": "READ VOLUME on the catalog"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Granting it at the schema level limits where tables can be created.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference"
  },
  {
    "id": 594,
    "text": "Which privilege lets a user call a function in Unity Catalog?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "USE CONNECTION"
      },
      {
        "letter": "B",
        "text": "EXECUTE"
      },
      {
        "letter": "C",
        "text": "SELECT"
      },
      {
        "letter": "D",
        "text": "MODIFY"
      }
    ],
    "correctAnswer": "B",
    "explanation": "EXECUTE is also used for registered models.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference"
  },
  {
    "id": 595,
    "text": "A nightly job must keep its access when its creator leaves the company. What should own or run it?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Another employee's account"
      },
      {
        "letter": "B",
        "text": "The All account users group"
      },
      {
        "letter": "C",
        "text": "An anonymous user"
      },
      {
        "letter": "D",
        "text": "A service principal"
      }
    ],
    "correctAnswer": "D",
    "explanation": "A service principal is an identity for automation.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/upgrade/"
  },
  {
    "id": 596,
    "text": "A user should read files in a volume but not change them. Which privilege fits?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "SELECT"
      },
      {
        "letter": "B",
        "text": "READ FILES on the metastore"
      },
      {
        "letter": "C",
        "text": "READ VOLUME"
      },
      {
        "letter": "D",
        "text": "WRITE VOLUME"
      }
    ],
    "correctAnswer": "C",
    "explanation": "WRITE VOLUME allows adding, changing and deleting files.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/privileges-reference"
  },
  {
    "id": 597,
    "text": "A user moves from sales to HR. Access is granted only to groups. What is the simplest change?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Create a new metastore"
      },
      {
        "letter": "B",
        "text": "Copy the tables to HR"
      },
      {
        "letter": "C",
        "text": "Edit grants on every table"
      },
      {
        "letter": "D",
        "text": "Change their group membership"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Granting to groups keeps access easy to maintain.",
    "objective": "7.2"
  },
  {
    "id": 598,
    "text": "SELECT is granted on catalog main. A new schema and table are added tomorrow. Who can read the table?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Nobody, until SELECT is granted on the new table"
      },
      {
        "letter": "B",
        "text": "The grantee, if they also have the usage privileges"
      },
      {
        "letter": "C",
        "text": "Only the owner of the new table"
      },
      {
        "letter": "D",
        "text": "The grantee, with no other privileges needed"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Privileges on a catalog apply to current and future objects.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts"
  },
  {
    "id": 599,
    "text": "Which command shows who has access to a table?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "LIST PRIVILEGES t"
      },
      {
        "letter": "B",
        "text": "SHOW GRANTS ON TABLE t"
      },
      {
        "letter": "C",
        "text": "DESCRIBE HISTORY t"
      },
      {
        "letter": "D",
        "text": "SHOW TABLES"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Access granted by an ABAC GRANT policy does not appear there.",
    "objective": "7.2"
  },
  {
    "id": 600,
    "text": "Where can privileges be managed without writing SQL?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Catalog Explorer"
      },
      {
        "letter": "B",
        "text": "The Spark UI"
      },
      {
        "letter": "C",
        "text": "The job matrix view"
      },
      {
        "letter": "D",
        "text": "The Git dialog"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The Permissions tab lets you grant and revoke privileges.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/"
  },
  {
    "id": 601,
    "text": "In the current docs, where does the SQL statement DENY apply?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "To every Unity Catalog object"
      },
      {
        "letter": "B",
        "text": "Only to service principals"
      },
      {
        "letter": "C",
        "text": "Only to volumes"
      },
      {
        "letter": "D",
        "text": "Only to the legacy hive_metastore"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Unity Catalog blocks whatever is not granted. Its explicit deny is an ABAC policy in Beta.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/security-deny"
  },
  {
    "id": 602,
    "text": "What undoes a DENY on a hive_metastore table?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "DROP the user"
      },
      {
        "letter": "B",
        "text": "UNDROP the table"
      },
      {
        "letter": "C",
        "text": "REVOKE the same privilege"
      },
      {
        "letter": "D",
        "text": "GRANT ALL PRIVILEGES"
      }
    ],
    "correctAnswer": "C",
    "explanation": "REVOKE removes the earlier DENY.",
    "objective": "7.2",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/security-deny"
  },
  {
    "id": 603,
    "text": "What must a row filter function return?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A string"
      },
      {
        "letter": "B",
        "text": "A number"
      },
      {
        "letter": "C",
        "text": "A table"
      },
      {
        "letter": "D",
        "text": "A boolean"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Rows are shown only when the result is true.",
    "objective": "7.3",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  {
    "id": 604,
    "text": "Which statement applies a row filter?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ALTER TABLE t ALTER COLUMN region SET MASK f"
      },
      {
        "letter": "B",
        "text": "CREATE ROW FILTER f ON TABLE t (region)"
      },
      {
        "letter": "C",
        "text": "GRANT ROW FILTER f ON TABLE t TO `users`"
      },
      {
        "letter": "D",
        "text": "ALTER TABLE t SET ROW FILTER f ON (region)"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The columns in ON are passed to the function.",
    "objective": "7.3",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  {
    "id": 605,
    "text": "How many row filters can one table have?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Up to five"
      },
      {
        "letter": "B",
        "text": "Two"
      },
      {
        "letter": "C",
        "text": "One"
      },
      {
        "letter": "D",
        "text": "No limit"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Put combined logic in a single function.",
    "objective": "7.3",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  {
    "id": 606,
    "text": "Which statement removes a column mask?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "ALTER TABLE t ALTER COLUMN c DROP MASK"
      },
      {
        "letter": "B",
        "text": "ALTER TABLE t DROP ROW FILTER c"
      },
      {
        "letter": "C",
        "text": "REVOKE MASK ON COLUMN c FROM TABLE t"
      },
      {
        "letter": "D",
        "text": "ALTER TABLE t ALTER COLUMN c UNSET MASK"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Remove the mask before you drop its function.",
    "objective": "7.3",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  {
    "id": 607,
    "text": "A mask function takes a STRING column. What type must it return?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "BOOLEAN"
      },
      {
        "letter": "B",
        "text": "STRING"
      },
      {
        "letter": "C",
        "text": "Any type"
      },
      {
        "letter": "D",
        "text": "ARRAY<STRING>"
      }
    ],
    "correctAnswer": "B",
    "explanation": "The result must match the type of the masked column.",
    "objective": "7.3",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  {
    "id": 608,
    "text": "A mask must depend on the row's country as well as the user's group. How is country passed to the function?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "With USING COLUMNS (country)"
      },
      {
        "letter": "B",
        "text": "With WHEN has_tag('country')"
      },
      {
        "letter": "C",
        "text": "With ON (country), as for a row filter"
      },
      {
        "letter": "D",
        "text": "With MATCH COLUMNS country"
      }
    ],
    "correctAnswer": "A",
    "explanation": "USING COLUMNS passes other columns or constants to the mask.",
    "objective": "7.3",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  {
    "id": 609,
    "text": "Which function checks whether the current user belongs to an account group?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "has_account_group_tag()"
      },
      {
        "letter": "B",
        "text": "current_user_in_role()"
      },
      {
        "letter": "C",
        "text": "check_group_privilege()"
      },
      {
        "letter": "D",
        "text": "is_account_group_member()"
      }
    ],
    "correctAnswer": "D",
    "explanation": "It is commonly used inside filters and masks.",
    "objective": "7.3",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  {
    "id": 610,
    "text": "Each regional manager should see only their region's rows, and the rules are stored in a table. Which design fits?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A column mask on region in every table"
      },
      {
        "letter": "B",
        "text": "A row filter that looks up a mapping table"
      },
      {
        "letter": "C",
        "text": "A separate copy of the table for each manager"
      },
      {
        "letter": "D",
        "text": "A GRANT SELECT with a WHERE clause per region"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Databricks suggests mapping tables for complex row rules.",
    "objective": "7.3",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply"
  },
  {
    "id": 611,
    "text": "What do ABAC policies use to decide which columns or tables they apply to?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Table names only"
      },
      {
        "letter": "B",
        "text": "File sizes"
      },
      {
        "letter": "C",
        "text": "Governed tags"
      },
      {
        "letter": "D",
        "text": "Notebook comments"
      }
    ],
    "correctAnswer": "C",
    "explanation": "A policy matches objects by their tags.",
    "objective": "7.4",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/core-concepts"
  },
  {
    "id": 612,
    "text": "Where should an ABAC policy usually be attached so that it covers the most data?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "On a notebook"
      },
      {
        "letter": "B",
        "text": "On a SQL warehouse"
      },
      {
        "letter": "C",
        "text": "At the catalog"
      },
      {
        "letter": "D",
        "text": "On one column"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Databricks recommends the highest practical level, usually the catalog.",
    "objective": "7.4",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/core-concepts"
  },
  {
    "id": 613,
    "text": "A table is tagged pii. Do its columns inherit the tag?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Only if the table is a managed table"
      },
      {
        "letter": "B",
        "text": "Yes, but only columns with a mask function"
      },
      {
        "letter": "C",
        "text": "No, columns must be tagged themselves"
      },
      {
        "letter": "D",
        "text": "Yes, every column inherits it at once"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Tables inherit tags from schemas and catalogs, but columns do not inherit from the table.",
    "objective": "7.4",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/core-concepts"
  },
  {
    "id": 614,
    "text": "A policy should mask email for everyone except HR admins. Which part of the policy handles the exception?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "MATCH COLUMNS"
      },
      {
        "letter": "B",
        "text": "EXCEPT"
      },
      {
        "letter": "C",
        "text": "COLUMN MASK"
      },
      {
        "letter": "D",
        "text": "ON CATALOG"
      }
    ],
    "correctAnswer": "B",
    "explanation": "TO names who the policy applies to, and EXCEPT names who is left out.",
    "objective": "7.4",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/core-concepts"
  },
  {
    "id": 615,
    "text": "When are table-level row filters and masks still a reasonable choice?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "When no user has access"
      },
      {
        "letter": "B",
        "text": "When one table needs its own logic"
      },
      {
        "letter": "C",
        "text": "When hundreds of tables share a rule"
      },
      {
        "letter": "D",
        "text": "When tables are external only"
      }
    ],
    "correctAnswer": "B",
    "explanation": "For shared rules, Databricks recommends ABAC.",
    "objective": "7.4",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/"
  },
  {
    "id": 616,
    "text": "A policy masks columns tagged pii across a catalog. What must someone do for a new table with a pii column?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Write a new policy"
      },
      {
        "letter": "B",
        "text": "Set a mask on the table"
      },
      {
        "letter": "C",
        "text": "Restart the warehouse"
      },
      {
        "letter": "D",
        "text": "Tag the column"
      }
    ],
    "correctAnswer": "D",
    "explanation": "The policy applies to any matching column in its scope.",
    "objective": "7.4",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/core-concepts"
  },
  {
    "id": 617,
    "text": "Which privilege is needed on a catalog to create an ABAC policy there?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "MANAGE, or ownership"
      },
      {
        "letter": "B",
        "text": "USE CATALOG only"
      },
      {
        "letter": "C",
        "text": "BROWSE"
      },
      {
        "letter": "D",
        "text": "SELECT"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Filter and mask policies also need EXECUTE on the function.",
    "objective": "7.4",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/core-concepts"
  }
];
