import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleToolMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bladeSharpnessScore: {
      displayName: 'BladeSharpnessScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSafetyCompliant: {
      displayName: 'IsSafetyCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMaintenanceDate: {
      displayName: 'LastMaintenanceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    manufacturer: {
      displayName: 'Manufacturer';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    toolId: {
      displayName: 'ToolId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toolType: {
      displayName: 'ToolType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Schedule maintenance for a cutting tool, updating the last maintenance date and blade sharpness score.
   */
  export interface Params {
    readonly bladeSharpnessScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMaintenanceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly manufacturer: ActionParam.PrimitiveType<'string'>;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly toolId: ActionParam.PrimitiveType<'string'>;

    readonly toolType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedule maintenance for a cutting tool, updating the last maintenance date and blade sharpness score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleToolMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleToolMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedule maintenance for a cutting tool, updating the last maintenance date and blade sharpness score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [bladeSharpnessScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenanceDate
 * @param {ActionParam.PrimitiveType<"string">} manufacturer
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"string">} toolId
 * @param {ActionParam.PrimitiveType<"string">} toolType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleToolMaintenance extends ActionDefinition<scheduleToolMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleToolMaintenance';
    description: 'Schedule maintenance for a cutting tool, updating the last maintenance date and blade sharpness score.';
    displayName: 'Schedule Tool Maintenance';
    modifiedEntities: {
      CuttingTool: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleToolMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-tool-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-tool-maintenance';

    signatures: scheduleToolMaintenance.Signatures;
  };
  apiName: 'scheduleToolMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-tool-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleToolMaintenance: scheduleToolMaintenance = {
  apiName: 'scheduleToolMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-tool-maintenance',
  osdkMetadata: $osdkMetadata,
};
