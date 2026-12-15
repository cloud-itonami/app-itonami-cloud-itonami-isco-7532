import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileSafetyReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewMemberId: {
      displayName: 'CrewMemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    hazardCategory: {
      displayName: 'HazardCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportDate: {
      displayName: 'ReportDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reportedByCrewMemberId: {
      displayName: 'ReportedByCrewMemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * File a new safety report for a cutting-tool hazard, material-handling concern, or equipment-condition issue.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewMemberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardCategory: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reportedByCrewMemberId: ActionParam.PrimitiveType<'string'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * File a new safety report for a cutting-tool hazard, material-handling concern, or equipment-condition issue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileSafetyReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileSafetyReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * File a new safety report for a cutting-tool hazard, material-handling concern, or equipment-condition issue.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [crewMemberId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardCategory
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportDate]
 * @param {ActionParam.PrimitiveType<"string">} reportedByCrewMemberId
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileSafetyReport extends ActionDefinition<fileSafetyReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileSafetyReport';
    description: 'File a new safety report for a cutting-tool hazard, material-handling concern, or equipment-condition issue.';
    displayName: 'File Safety Report';
    modifiedEntities: {
      SafetyReport: {
        created: true;
        modified: false;
      };
    };
    parameters: fileSafetyReport.ParamsDefinition;
    rid: 'ri.action.file-safety-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-safety-report';

    signatures: fileSafetyReport.Signatures;
  };
  apiName: 'fileSafetyReport';
  type: 'action';
  unsanitizedApiName: 'file-safety-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileSafetyReport: fileSafetyReport = {
  apiName: 'fileSafetyReport',
  type: 'action',
  unsanitizedApiName: 'file-safety-report',
  osdkMetadata: $osdkMetadata,
};
