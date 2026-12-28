import type { Question } from "./questions";

// Written for the exam guide updated August 6, 2026 (exam version May 4, 2026).
export const questionsAug2026: Question[] = [
  {
    "id": 301,
    "text": "About 200 analysts run ad hoc SQL and dashboards at unpredictable times. They need fast startup, and the team wants compute to scale with demand. Which compute fits best?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A classic all-purpose cluster shared by all analysts"
      },
      {
        "letter": "B",
        "text": "A serverless SQL warehouse"
      },
      {
        "letter": "C",
        "text": "A jobs cluster that runs continuously"
      },
      {
        "letter": "D",
        "text": "One single-node cluster per analyst"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Serverless SQL warehouses start fastest and autoscale quickly when queries queue.",
    "source": "https://docs.databricks.com/aws/en/compute/sql-warehouse/warehouse-types",
    "objective": "1.2"
  },
  {
    "id": 302,
    "text": "In a classic workspace, where do the clusters that process data run?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "In the classic compute plane, inside your own cloud account"
      },
      {
        "letter": "B",
        "text": "In the Unity Catalog metastore"
      },
      {
        "letter": "C",
        "text": "In the workspace web application"
      },
      {
        "letter": "D",
        "text": "In the control plane, inside the Databricks account"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The control plane hosts backend services and the web app. Classic compute runs in your cloud account.",
    "source": "https://docs.databricks.com/aws/en/getting-started/high-level-architecture",
    "objective": "1.1"
  },
  {
    "id": 303,
    "text": "A nightly ETL notebook runs unattended on an all-purpose cluster. How can the team cut cost with the least change?",
    "domain": "Section 1: Databricks Intelligence Platform",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Turn off auto-termination so the cluster stays warm"
      },
      {
        "letter": "B",
        "text": "Add more workers to the all-purpose cluster"
      },
      {
        "letter": "C",
        "text": "Move the notebook to a pro SQL warehouse"
      },
      {
        "letter": "D",
        "text": "Run it on jobs compute or serverless jobs"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Automated workloads cost significantly less on jobs compute than on all-purpose compute.",
    "source": "https://docs.databricks.com/aws/en/lakehouse-architecture/cost-optimization/best-practices",
    "objective": "1.2"
  },
  {
    "id": 304,
    "text": "An analyst runs the same COPY INTO statement twice on one folder. Between runs, one loaded file is edited in place. What does the second run do with that file?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Skips it, because the file was already loaded"
      },
      {
        "letter": "B",
        "text": "Fails with a duplicate file error"
      },
      {
        "letter": "C",
        "text": "Merges only the changed rows"
      },
      {
        "letter": "D",
        "text": "Reloads it, because its contents changed"
      }
    ],
    "correctAnswer": "A",
    "explanation": "COPY INTO is idempotent. Loaded files are skipped even if they were modified. Set the force copy option to reload them.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into",
    "objective": "2.2"
  },
  {
    "id": 305,
    "text": "An Auto Loader stream with no supplied schema uses default settings. A new column appears in the source files. What happens?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The stream stops and cannot restart until the file is deleted"
      },
      {
        "letter": "B",
        "text": "The stream continues and ignores the column"
      },
      {
        "letter": "C",
        "text": "The stream stops, the column is added to the schema, and a restart continues"
      },
      {
        "letter": "D",
        "text": "The stream continues and stores the value in _rescued_data"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The default mode without a schema is addNewColumns. Run the stream as a job with retries so it restarts by itself.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema",
    "objective": "2.3"
  },
  {
    "id": 306,
    "text": "An Auto Loader stream must never stop because of new columns, and no source data may be lost. Which schema evolution mode fits?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "none"
      },
      {
        "letter": "B",
        "text": "failOnNewColumns"
      },
      {
        "letter": "C",
        "text": "addNewColumns"
      },
      {
        "letter": "D",
        "text": "rescue"
      }
    ],
    "correctAnswer": "D",
    "explanation": "rescue keeps the schema fixed and writes new columns to the rescued data column. none also keeps running, but it ignores new columns.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema",
    "objective": "2.3"
  },
  {
    "id": 307,
    "text": "A team supplies an explicit schema to Auto Loader and sets no evolution mode. A new column arrives. What happens by default?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The new column is ignored and the stream keeps running"
      },
      {
        "letter": "B",
        "text": "The stream fails with an UnknownFieldException"
      },
      {
        "letter": "C",
        "text": "The column type is widened"
      },
      {
        "letter": "D",
        "text": "The column is added to the end of the schema"
      }
    ],
    "correctAnswer": "A",
    "explanation": "When you provide a schema, the default mode is none. New columns are not rescued unless rescuedDataColumn is set.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema",
    "objective": "2.3"
  },
  {
    "id": 308,
    "text": "Files arrive all day, but the business needs the table refreshed only once a night. The team wants to process only new files and pay for no idle compute. What should they do?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Schedule Auto Loader with Trigger.AvailableNow"
      },
      {
        "letter": "B",
        "text": "Overwrite the table from the whole folder each night"
      },
      {
        "letter": "C",
        "text": "Use the rescue schema evolution mode"
      },
      {
        "letter": "D",
        "text": "Run Auto Loader continuously"
      }
    ],
    "correctAnswer": "A",
    "explanation": "AvailableNow processes everything that arrived before the query started, then stops. The checkpoint tracks which files are done.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production",
    "objective": "2.3"
  },
  {
    "id": 309,
    "text": "Auto Loader uses directory listing on a folder with millions of files. Discovery is slow and list calls are expensive. What does Databricks recommend?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Shorten the trigger interval"
      },
      {
        "letter": "B",
        "text": "Switch the schema evolution mode to none"
      },
      {
        "letter": "C",
        "text": "Store the checkpoint in the source folder"
      },
      {
        "letter": "D",
        "text": "Use file events on the external location"
      }
    ],
    "correctAnswer": "D",
    "explanation": "File events need a one-time permission setup and have the lowest cost for most workloads.",
    "source": "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/best-practices",
    "objective": "2.3"
  },
  {
    "id": 310,
    "text": "A company wants Salesforce objects in Unity Catalog, kept up to date, with as little pipeline maintenance as possible. Which option fits?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A Structured Streaming job with custom code"
      },
      {
        "letter": "B",
        "text": "A Lakeflow Connect managed connector"
      },
      {
        "letter": "C",
        "text": "A notebook that calls the Salesforce REST API"
      },
      {
        "letter": "D",
        "text": "COPY INTO from a nightly CSV export"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Managed connectors are configured, not coded. They handle incremental reads and are governed by Unity Catalog.",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/",
    "objective": "2.4"
  },
  {
    "id": 311,
    "text": "A team needs to change the ingestion logic itself, which their managed connector does not allow. What should they use?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Lakeflow pipelines or Structured Streaming"
      },
      {
        "letter": "B",
        "text": "A Unity Catalog row filter"
      },
      {
        "letter": "C",
        "text": "A second managed connector on the same source"
      },
      {
        "letter": "D",
        "text": "A larger SQL warehouse"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Managed connectors let you choose objects, destination and schedule, but not the ingestion process.",
    "source": "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/faq",
    "objective": "2.4"
  },
  {
    "id": 312,
    "text": "A notebook reads a very large table over JDBC, and only one task does all the work. What should the engineer set?",
    "domain": "Section 2: Data Ingestion and Loading",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "cloudFiles.maxFileAge"
      },
      {
        "letter": "B",
        "text": "partitionColumn, lowerBound, upperBound and numPartitions"
      },
      {
        "letter": "C",
        "text": "spark.sql.autoBroadcastJoinThreshold"
      },
      {
        "letter": "D",
        "text": "spark.driver.memory"
      }
    ],
    "correctAnswer": "B",
    "explanation": "JDBC reads use a single thread by default. These four options split the read into parallel queries.",
    "source": "https://docs.databricks.com/aws/en/connect/jdbc-connection",
    "objective": "2.5"
  },
  {
    "id": 313,
    "text": "A bronze column holds date strings, and some are malformed. With ANSI mode on, the engineer wants bad values to become null instead of failing the query. Which expression works?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "COALESCE(CAST(order_date AS DATE), NULL)"
      },
      {
        "letter": "B",
        "text": "order_date::DATE"
      },
      {
        "letter": "C",
        "text": "TRY_CAST(order_date AS DATE)"
      },
      {
        "letter": "D",
        "text": "CAST(order_date AS DATE)"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Under ANSI mode a plain CAST raises an error on malformed input, even inside COALESCE. TRY_CAST returns null.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-ansi-compliance",
    "objective": "3.1"
  },
  {
    "id": 314,
    "text": "DataFrame orders has columns (id, amount). DataFrame returns has columns (amount, id). An engineer calls orders.union(returns) and the values look wrong. What is the fix?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Use unionAll"
      },
      {
        "letter": "B",
        "text": "Use a left join on id"
      },
      {
        "letter": "C",
        "text": "Call distinct() after the union"
      },
      {
        "letter": "D",
        "text": "Use unionByName"
      }
    ],
    "correctAnswer": "D",
    "explanation": "union matches columns by position, and unionAll behaves the same way. unionByName matches by name.",
    "objective": "3.2"
  },
  {
    "id": 315,
    "text": "Each order has an items array, and some arrays are empty. The result needs one row per item, and it must keep orders that have no items. Which function fits?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "flatten"
      },
      {
        "letter": "B",
        "text": "explode_outer"
      },
      {
        "letter": "C",
        "text": "explode"
      },
      {
        "letter": "D",
        "text": "collect_list"
      }
    ],
    "correctAnswer": "B",
    "explanation": "explode drops rows whose array is null or empty. explode_outer keeps them with a null item.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/functions/explode",
    "objective": "3.3"
  },
  {
    "id": 316,
    "text": "A table has several rows per customer_id. The silver table must keep only the most recent row for each customer. Which approach is reliable?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "approx_count_distinct(customer_id)"
      },
      {
        "letter": "B",
        "text": "row_number() partitioned by customer_id and ordered by updated_at descending, keeping row 1"
      },
      {
        "letter": "C",
        "text": "dropDuplicates([\"customer_id\"])"
      },
      {
        "letter": "D",
        "text": "distinct() on the whole table"
      }
    ],
    "correctAnswer": "B",
    "explanation": "dropDuplicates keeps an arbitrary row per key. A window function makes the choice explicit.",
    "objective": "3.4"
  },
  {
    "id": 317,
    "text": "A dashboard needs the number of distinct users across billions of rows. A small error is acceptable, and speed matters. Which function fits?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "approx_count_distinct"
      },
      {
        "letter": "B",
        "text": "count(DISTINCT user_id)"
      },
      {
        "letter": "C",
        "text": "count(*)"
      },
      {
        "letter": "D",
        "text": "summary()"
      }
    ],
    "correctAnswer": "A",
    "explanation": "An approximate count uses far less memory and time than an exact distinct count.",
    "objective": "3.4"
  },
  {
    "id": 318,
    "text": "A DataFrame join produces a few huge shuffle partitions that spill to disk. Which setting should be adjusted first?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "spark.driver.memory"
      },
      {
        "letter": "B",
        "text": "cloudFiles.schemaHints"
      },
      {
        "letter": "C",
        "text": "spark.sql.shuffle.partitions"
      },
      {
        "letter": "D",
        "text": "spark.default.parallelism"
      }
    ],
    "correctAnswer": "C",
    "explanation": "This setting controls partitions after DataFrame and SQL shuffles. It can be set to auto. spark.default.parallelism applies to RDD operations.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page",
    "objective": "3.5"
  },
  {
    "id": 319,
    "text": "A 2 TB fact table joins a 5 MB lookup table with a sort merge join because table statistics are missing. Which change most directly avoids shuffling the fact table?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Raise spark.default.parallelism"
      },
      {
        "letter": "B",
        "text": "Set spark.sql.autoBroadcastJoinThreshold to -1"
      },
      {
        "letter": "C",
        "text": "Add a BROADCAST hint on the lookup table"
      },
      {
        "letter": "D",
        "text": "Add a BROADCAST hint on the fact table"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The hinted side is broadcast regardless of the threshold. Setting the threshold to -1 turns automatic broadcast off.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-hints",
    "objective": "3.5"
  },
  {
    "id": 320,
    "text": "A gold aggregate must stay correct when source rows are updated or deleted, and its results should be precomputed. Which object fits?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A standard view"
      },
      {
        "letter": "B",
        "text": "A materialized view"
      },
      {
        "letter": "C",
        "text": "A temporary view"
      },
      {
        "letter": "D",
        "text": "A streaming table"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Materialized views store results and reflect source changes on refresh. Streaming tables process each row once.",
    "source": "https://docs.databricks.com/aws/en/data-engineering/tables-views",
    "objective": "3.6"
  },
  {
    "id": 321,
    "text": "A pipeline must remove rows where price is not positive, keep running, and record how many rows were removed. Which expectation fits?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "@dp.expect_or_drop(\"valid_price\", \"price > 0\")"
      },
      {
        "letter": "B",
        "text": "@dp.expect_or_fail(\"valid_price\", \"price > 0\")"
      },
      {
        "letter": "C",
        "text": "@dp.expect(\"valid_price\", \"price > 0\")"
      },
      {
        "letter": "D",
        "text": "A CHECK constraint on the target table"
      }
    ],
    "correctAnswer": "A",
    "explanation": "expect keeps bad rows, expect_or_fail stops the update, and a CHECK constraint rejects the write.",
    "source": "https://docs.databricks.com/aws/en/ldp/expectations",
    "objective": "3.7"
  },
  {
    "id": 322,
    "text": "An engineer runs df.fillna(0) on a DataFrame with integer and string columns that both contain nulls. What is the result?",
    "domain": "Section 3: Data Transformation and Modeling",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "All nulls become 0"
      },
      {
        "letter": "B",
        "text": "The call fails with a type error"
      },
      {
        "letter": "C",
        "text": "Integer nulls become 0 and string nulls stay null"
      },
      {
        "letter": "D",
        "text": "String nulls become \"0\" and integer nulls stay null"
      }
    ],
    "correctAnswer": "C",
    "explanation": "fillna applies only to columns whose type matches the value. Pass a dictionary to fill different types.",
    "objective": "3.1"
  },
  {
    "id": 323,
    "text": "A cleanup task must run after three upstream tasks finish, whether they succeed or fail. Which Run if option should it use?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "None failed"
      },
      {
        "letter": "B",
        "text": "At least one failed"
      },
      {
        "letter": "C",
        "text": "All done"
      },
      {
        "letter": "D",
        "text": "All succeeded"
      }
    ],
    "correctAnswer": "C",
    "explanation": "All done runs the task after its dependencies have run, regardless of their status.",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if",
    "objective": "4.1"
  },
  {
    "id": 324,
    "text": "The same notebook must run once for each of 30 regions, with the region passed as a parameter. Which Lakeflow Jobs feature fits best?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A Run if dependency"
      },
      {
        "letter": "B",
        "text": "An If/else condition task"
      },
      {
        "letter": "C",
        "text": "Thirty separate jobs"
      },
      {
        "letter": "D",
        "text": "A For each task"
      }
    ],
    "correctAnswer": "D",
    "explanation": "A For each task runs a nested task in a loop with different parameters each time.",
    "source": "https://docs.databricks.com/aws/en/jobs/control-flow",
    "objective": "4.1"
  },
  {
    "id": 325,
    "text": "A task counts rejected rows. If the count is above 100, the job should follow one path, otherwise another. What should the engineer use?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "An If/else condition that compares a task value"
      },
      {
        "letter": "B",
        "text": "A file arrival trigger"
      },
      {
        "letter": "C",
        "text": "Run if set to At least one failed"
      },
      {
        "letter": "D",
        "text": "Retries on the counting task"
      }
    ],
    "correctAnswer": "A",
    "explanation": "If/else compares values. Run if only looks at the status of upstream tasks.",
    "source": "https://docs.databricks.com/aws/en/jobs/control-flow",
    "objective": "4.1"
  },
  {
    "id": 326,
    "text": "A vendor uploads files to cloud storage at unpredictable times. Processing should start soon after they land, without compute sitting idle. Which trigger fits?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Scheduled every 5 minutes"
      },
      {
        "letter": "B",
        "text": "Continuous"
      },
      {
        "letter": "C",
        "text": "Manual"
      },
      {
        "letter": "D",
        "text": "File arrival"
      }
    ],
    "correctAnswer": "D",
    "explanation": "File arrival triggers monitor a Unity Catalog external location or volume and start a run when new files land.",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers",
    "objective": "4.4"
  },
  {
    "id": 327,
    "text": "A reporting job should run whenever another team's Delta table receives new data. The load time varies each day. Which trigger fits?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Table update"
      },
      {
        "letter": "B",
        "text": "Continuous"
      },
      {
        "letter": "C",
        "text": "Scheduled at midnight"
      },
      {
        "letter": "D",
        "text": "File arrival on the table's storage path"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A table update trigger starts the job when the source table changes.",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers",
    "objective": "4.4"
  },
  {
    "id": 328,
    "text": "Files arrive in bursts of several hundred over a few minutes. A file arrival trigger starts runs before each burst is complete. Which setting helps most?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Run if: None failed"
      },
      {
        "letter": "B",
        "text": "Maximum retries"
      },
      {
        "letter": "C",
        "text": "Wait after last change"
      },
      {
        "letter": "D",
        "text": "Task timeout"
      }
    ],
    "correctAnswer": "C",
    "explanation": "The trigger waits until no new files have arrived for the set time before it starts a run.",
    "source": "https://docs.databricks.com/aws/en/jobs/triggers",
    "objective": "4.3"
  },
  {
    "id": 329,
    "text": "In a job, task C depends on tasks A and B. A and B do not depend on each other. How does the job run them by default?",
    "domain": "Section 4: Working with Lakeflow Jobs",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A and B run in parallel, and C runs after both succeed"
      },
      {
        "letter": "B",
        "text": "All three run in parallel"
      },
      {
        "letter": "C",
        "text": "C runs as soon as either A or B succeeds"
      },
      {
        "letter": "D",
        "text": "A, B and C run one after another"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Tasks without a dependency between them can run in parallel. The default Run if condition is All succeeded.",
    "source": "https://docs.databricks.com/aws/en/jobs/run-if",
    "objective": "4.2"
  },
  {
    "id": 330,
    "text": "A team wants one codebase to deploy to dev, test and prod, with a different catalog in each. What should they use?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "One bundle with a target per environment and a catalog variable overridden in each target"
      },
      {
        "letter": "B",
        "text": "One bundle with the prod catalog written into each notebook"
      },
      {
        "letter": "C",
        "text": "Three copies of the bundle, one per environment"
      },
      {
        "letter": "D",
        "text": "Three Git folders with different branches and no bundle"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Targets define environments, and each target can override top-level variables.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables",
    "objective": "5.2"
  },
  {
    "id": 331,
    "text": "A bundle sets catalog in three places: the variable's default, the prod target, and a --var flag on the deploy command. Which value is used for prod?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The default"
      },
      {
        "letter": "B",
        "text": "The deployment fails because of the conflict"
      },
      {
        "letter": "C",
        "text": "The prod target"
      },
      {
        "letter": "D",
        "text": "The --var flag"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Order: --var, BUNDLE_VAR_ environment variables, variable-overrides.json, target values, then the default.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/variables",
    "objective": "5.2"
  },
  {
    "id": 332,
    "text": "After deploying a bundle, an engineer finds the job's schedule paused and its name prefixed with [dev ...]. Why?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "The CLI was run without bundle run"
      },
      {
        "letter": "B",
        "text": "The target uses development mode"
      },
      {
        "letter": "C",
        "text": "The job has no run_as identity"
      },
      {
        "letter": "D",
        "text": "The bundle failed validation"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Development mode prefixes resource names and pauses schedules. Production mode does neither.",
    "source": "https://docs.databricks.com/aws/en/ldp/convert-to-dab",
    "objective": "5.3"
  },
  {
    "id": 333,
    "text": "A CI pipeline should catch bundle configuration errors on every pull request without changing any workspace resources. Which command fits?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "databricks bundle validate"
      },
      {
        "letter": "B",
        "text": "databricks bundle destroy"
      },
      {
        "letter": "C",
        "text": "databricks bundle run"
      },
      {
        "letter": "D",
        "text": "databricks bundle deploy"
      }
    ],
    "correctAnswer": "A",
    "explanation": "validate checks the configuration. deploy creates or updates resources, and run starts a job or pipeline.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/faqs",
    "objective": "5.4"
  },
  {
    "id": 334,
    "text": "A job needs a processing date that operators can change for a single run without redeploying the bundle. What should the engineer use?",
    "domain": "Section 5: Implementing CI/CD",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A bundle variable passed at run time"
      },
      {
        "letter": "B",
        "text": "A value written into the notebook"
      },
      {
        "letter": "C",
        "text": "A job parameter, with a bundle variable as its default"
      },
      {
        "letter": "D",
        "text": "A new target for each date"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Bundle variables resolve at deployment. Job parameters resolve when the job runs.",
    "source": "https://docs.databricks.com/aws/en/dev-tools/bundles/job-parameters",
    "objective": "5.2"
  },
  {
    "id": 335,
    "text": "In a Spark stage, the 75th percentile task takes 20 seconds and the longest takes 25 minutes. What is the most likely cause?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Too many small tasks"
      },
      {
        "letter": "B",
        "text": "A library conflict"
      },
      {
        "letter": "C",
        "text": "A missing checkpoint"
      },
      {
        "letter": "D",
        "text": "Data skew"
      }
    ],
    "correctAnswer": "D",
    "explanation": "A maximum far above the 75th percentile points to skew. Databricks suggests looking when the gap is 50% or more.",
    "source": "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page",
    "objective": "6.3"
  },
  {
    "id": 336,
    "text": "A table is filtered on different high-cardinality columns as query patterns change. The team wants a layout they can change later without rewriting all existing data. What fits?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Partitioning combined with ZORDER"
      },
      {
        "letter": "B",
        "text": "A separate copy of the table per filter"
      },
      {
        "letter": "C",
        "text": "Partitioning on the most used column"
      },
      {
        "letter": "D",
        "text": "Liquid clustering"
      }
    ],
    "correctAnswer": "D",
    "explanation": "Clustering keys can be changed with ALTER TABLE, and existing data is not rewritten at that point. Clustering cannot be combined with partitioning or ZORDER.",
    "source": "https://docs.databricks.com/aws/en/tables/clustering",
    "objective": "6.4"
  },
  {
    "id": 337,
    "text": "Which tables does predictive optimization maintain by running OPTIMIZE, VACUUM and ANALYZE automatically?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Temporary views"
      },
      {
        "letter": "B",
        "text": "All tables in cloud storage"
      },
      {
        "letter": "C",
        "text": "Unity Catalog managed tables"
      },
      {
        "letter": "D",
        "text": "Unity Catalog external tables only"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Predictive optimization covers Unity Catalog managed tables. You maintain external tables yourself.",
    "source": "https://docs.databricks.com/aws/en/optimizations/predictive-optimization",
    "objective": "6.4"
  },
  {
    "id": 338,
    "text": "Two notebooks on the same cluster need different versions of one Python package. What is the best solution?",
    "domain": "Section 6: Troubleshooting, Monitoring, and Optimization",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "Install both versions as compute-scoped libraries"
      },
      {
        "letter": "B",
        "text": "Install one version with an init script"
      },
      {
        "letter": "C",
        "text": "Install the package in each notebook with %pip"
      },
      {
        "letter": "D",
        "text": "Increase driver memory"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Notebook-scoped libraries do not affect other notebooks on the same compute.",
    "source": "https://docs.databricks.com/aws/en/libraries/",
    "objective": "6.5"
  },
  {
    "id": 339,
    "text": "A user has SELECT on main.sales.orders but gets a permission error when querying it. Everything else is configured correctly. What is most likely missing?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "MODIFY on the table"
      },
      {
        "letter": "B",
        "text": "USE CATALOG on main or USE SCHEMA on main.sales"
      },
      {
        "letter": "C",
        "text": "BROWSE on the metastore"
      },
      {
        "letter": "D",
        "text": "Ownership of the schema"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Reading a table needs USE CATALOG, USE SCHEMA and SELECT.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts",
    "objective": "7.2"
  },
  {
    "id": 340,
    "text": "A team must convert a large external Delta table to a managed table. They want to keep its history and permissions with minimal downtime. Which command fits?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "CREATE TABLE t2 AS SELECT * FROM t"
      },
      {
        "letter": "B",
        "text": "ALTER TABLE t SET MANAGED"
      },
      {
        "letter": "C",
        "text": "DROP TABLE t, then UNDROP TABLE t"
      },
      {
        "letter": "D",
        "text": "ALTER TABLE t UNSET MANAGED"
      }
    ],
    "correctAnswer": "B",
    "explanation": "SET MANAGED keeps history, settings and permissions, and handles concurrent writes. Databricks recommends it over CTAS.",
    "source": "https://docs.databricks.com/aws/en/tables/convert-to-managed",
    "objective": "7.1"
  },
  {
    "id": 341,
    "text": "Three days after converting an external table with SET MANAGED, a team needs to undo it. What should they run?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "RESTORE TABLE t TO VERSION AS OF 0"
      },
      {
        "letter": "B",
        "text": "UNDROP TABLE t"
      },
      {
        "letter": "C",
        "text": "ALTER TABLE t SET EXTERNAL"
      },
      {
        "letter": "D",
        "text": "ALTER TABLE t UNSET MANAGED"
      }
    ],
    "correctAnswer": "D",
    "explanation": "UNSET MANAGED rolls the conversion back within 14 days by pointing the table at its original location.",
    "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-alter-table",
    "objective": "7.1"
  },
  {
    "id": 342,
    "text": "An external table is dropped in Unity Catalog. What happens to its data files?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "They are deleted after 7 days"
      },
      {
        "letter": "B",
        "text": "They stay in cloud storage"
      },
      {
        "letter": "C",
        "text": "They are deleted immediately"
      },
      {
        "letter": "D",
        "text": "They move to managed storage"
      }
    ],
    "correctAnswer": "B",
    "explanation": "Dropping an external table removes only its metadata.",
    "source": "https://docs.databricks.com/aws/en/tables/external",
    "objective": "7.1"
  },
  {
    "id": 343,
    "text": "Only the finance group may see full card numbers. Everyone else should see a masked value in the same column of one table. What should the engineer use?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A row filter on the card column"
      },
      {
        "letter": "B",
        "text": "A second table without the column"
      },
      {
        "letter": "C",
        "text": "REVOKE SELECT on the table from other groups"
      },
      {
        "letter": "D",
        "text": "A column mask function that checks is_account_group_member('finance')"
      }
    ],
    "correctAnswer": "D",
    "explanation": "A column mask returns the real or masked value for each user. A row filter hides whole rows.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply",
    "objective": "7.3"
  },
  {
    "id": 344,
    "text": "Hundreds of tables across a catalog contain PII, and new ones are added every week. The same masking rule must apply to all of them. What scales best?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "A column mask set on each table"
      },
      {
        "letter": "B",
        "text": "An ABAC column mask policy on the catalog, matched by a governed tag"
      },
      {
        "letter": "C",
        "text": "A masked view for each table"
      },
      {
        "letter": "D",
        "text": "A row filter on each schema"
      }
    ],
    "correctAnswer": "B",
    "explanation": "One ABAC policy covers every tagged column in its scope, including those in new tables.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/core-concepts",
    "objective": "7.4"
  },
  {
    "id": 345,
    "text": "A group needs to read every current and future table in main.sales. It already has USE CATALOG and USE SCHEMA. What is the simplest grant?",
    "domain": "Section 7: Governance and Security",
    "level": "associate",
    "options": [
      {
        "letter": "A",
        "text": "GRANT BROWSE ON CATALOG main"
      },
      {
        "letter": "B",
        "text": "GRANT MODIFY ON SCHEMA main.sales"
      },
      {
        "letter": "C",
        "text": "GRANT SELECT ON SCHEMA main.sales"
      },
      {
        "letter": "D",
        "text": "GRANT SELECT on each table, repeated for new tables"
      }
    ],
    "correctAnswer": "C",
    "explanation": "Privileges granted on a schema apply to all current and future objects in it.",
    "source": "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts",
    "objective": "7.2"
  }
];

export const aug2026Order: number[] = [312,320,305,330,329,325,326,301,343,318,333,315,314,335,302,345,341,317,338,342,313,337,327,321,344,319,309,340,324,304,336,308,331,332,323,339,307,311,322,310,334,328,306,303,316];
