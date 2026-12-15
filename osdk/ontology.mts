import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7532 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCuttingWorkshop = defineObject({
  apiName: "CuttingWorkshop",
  displayName: "Cutting Workshop",
  pluralDisplayName: "Cutting Workshops",
  description: "A physical garment-cutting workshop facility that houses cutting machines, rotary cutters, shears, and associated equipment.",
  primaryKeyPropertyApiName: "workshopId",
  titlePropertyApiName: "workshopId",
  implementsInterfaces: interfaceMapping,
  properties: {
    workshopId: str(),
    facilityName: str(),
    floorAreaSquareMeters: dbl(),
    maxConcurrentCrew: int(),
    lastInspectionDate: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual patternmaker or cutter assigned to a garment-cutting workshop, governed by the CutCoordActor.",
  primaryKeyPropertyApiName: "crewMemberId",
  titlePropertyApiName: "crewMemberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewMemberId: str(),
    givenName: str(),
    familyName: str(),
    iscoOccupationCode: str(),
    certificationLevel: str(),
    hireDate: ts(),
    isActive: bool(),
    workshopId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCuttingTask = defineObject({
  apiName: "CuttingTask",
  displayName: "Cutting Task",
  pluralDisplayName: "Cutting Tasks",
  description: "A scheduled cutting operation assigned to a crew member within a workshop, tracking fabric requirements and tool usage.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    fabricType: str(),
    estimatedDurationMinutes: int(),
    scheduledStartTime: ts(),
    isCompleted: bool(),
    toolHazardLevel: str(),
    crewMemberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCuttingTool = defineObject({
  apiName: "CuttingTool",
  displayName: "Cutting Tool",
  pluralDisplayName: "Cutting Tools",
  description: "A rotary cutter, cutting machine, shear, or similar tool used in garment cutting operations, tracked for safety and maintenance.",
  primaryKeyPropertyApiName: "toolId",
  titlePropertyApiName: "toolId",
  implementsInterfaces: interfaceMapping,
  properties: {
    toolId: str(),
    toolType: str(),
    manufacturer: str(),
    lastMaintenanceDate: ts(),
    bladeSharpnessScore: dbl(),
    isSafetyCompliant: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement order for fabric, thread, or other materials needed for garment-cutting operations.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    materialDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    orderDate: ts(),
    expectedDeliveryDate: ts(),
    isFulfilled: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyReport = defineObject({
  apiName: "SafetyReport",
  displayName: "Safety Report",
  pluralDisplayName: "Safety Reports",
  description: "A record of a cutting-tool hazard, material-handling concern, or equipment-condition issue reported within the workshop.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    hazardCategory: str(),
    severityLevel: str(),
    reportedByCrewMemberId: str(),
    reportDate: ts(),
    isResolved: bool(),
    crewMemberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkshopHasCrewMember = defineLink({
  apiName: "workshopHasCrewMember",
  one: {
    object: objCuttingWorkshop,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewMember,
    metadata: {
      apiName: "workshop",
      displayName: "workshop",
      pluralDisplayName: "workshop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workshopId",
});

export const linkCrewMemberAssignedToTask = defineLink({
  apiName: "crewMemberAssignedToTask",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCuttingTask,
    metadata: {
      apiName: "assignedCrewMember",
      displayName: "assignedCrewMember",
      pluralDisplayName: "assignedCrewMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewMemberId",
});

export const linkCuttingTaskUsesTool = defineLink({
  apiName: "cuttingTaskUsesTool",
  one: {
    object: objCuttingTask,
    metadata: {
      apiName: "requiredTools",
      displayName: "requiredTools",
      pluralDisplayName: "requiredTools",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCuttingTool,
    metadata: {
      apiName: "usedByTask",
      displayName: "usedByTask",
      pluralDisplayName: "usedByTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkCuttingTaskRequiresSupply = defineLink({
  apiName: "cuttingTaskRequiresSupply",
  one: {
    object: objCuttingTask,
    metadata: {
      apiName: "requiredSupplies",
      displayName: "requiredSupplies",
      pluralDisplayName: "requiredSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "fulfillsTask",
      displayName: "fulfillsTask",
      pluralDisplayName: "fulfillsTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkCrewMemberFilesSafetyReport = defineLink({
  apiName: "crewMemberFilesSafetyReport",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "filedReports",
      displayName: "filedReports",
      pluralDisplayName: "filedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyReport,
    metadata: {
      apiName: "filedByCrewMember",
      displayName: "filedByCrewMember",
      pluralDisplayName: "filedByCrewMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewMemberId",
});

export const actionAssignCuttingTask = defineCreateObjectAction({
  objectType: objCuttingTask,
  apiName: "assign-cutting-task",
  displayName: "Assign Cutting Task",
  description: "Assign a cutting task to a specific crew member, validating certification level and availability before scheduling.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    fabricType: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileSafetyReport = defineCreateObjectAction({
  objectType: objSafetyReport,
  apiName: "file-safety-report",
  displayName: "File Safety Report",
  description: "File a new safety report for a cutting-tool hazard, material-handling concern, or equipment-condition issue.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    hazardCategory: reqStr(),
    severityLevel: reqStr(),
    reportedByCrewMemberId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCuttingTask = defineCreateObjectAction({
  objectType: objCuttingTask,
  apiName: "complete-cutting-task",
  displayName: "Complete Cutting Task",
  description: "Mark a cutting task as completed and record actual duration versus estimated duration.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    fabricType: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Create a new supply order for fabric or materials needed by a cutting task.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    materialDescription: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleToolMaintenance = defineCreateObjectAction({
  objectType: objCuttingTool,
  apiName: "schedule-tool-maintenance",
  displayName: "Schedule Tool Maintenance",
  description: "Schedule maintenance for a cutting tool, updating the last maintenance date and blade sharpness score.",
  status: "active",
  parameterConfiguration: {
    toolId: reqStr(),
    toolType: reqStr(),
    manufacturer: reqStr(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
