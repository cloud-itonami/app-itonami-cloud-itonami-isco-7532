export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7532" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-753-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.garmentcuttingworkshopscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7532" as const;
export const ONTOLOGY_DISPLAY_NAME = "Garment Cutting Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7532 (Garment and Related Patternmakers and Cutters) covering workshop scheduling, cutting-tool safety, crew management, and supply-chain coordination under a governor-gated actor" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/garment-cutting-workshop-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CuttingWorkshop": "workshopId",
  "CrewMember": "crewMemberId",
  "CuttingTask": "taskId",
  "CuttingTool": "toolId",
  "SupplyOrder": "orderId",
  "SafetyReport": "reportId"
} as const;
export const ACTION_BINDINGS = {
  "assign-cutting-task": {
    "objectType": "CuttingTask",
    "primaryKey": "taskId"
  },
  "file-safety-report": {
    "objectType": "SafetyReport",
    "primaryKey": "reportId"
  },
  "complete-cutting-task": {
    "objectType": "CuttingTask",
    "primaryKey": "taskId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "schedule-tool-maintenance": {
    "objectType": "CuttingTool",
    "primaryKey": "toolId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
