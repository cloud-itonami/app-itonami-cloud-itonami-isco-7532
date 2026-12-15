import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CuttingTask } from './CuttingTask.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CuttingTool {
  export type PropertyKeys =
    | 'bladeSharpnessScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSafetyCompliant'
    | 'lastMaintenanceDate'
    | 'manufacturer'
    | 'taskId'
    | 'toolId'
    | 'toolType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly usedByTask: $SingleLinkAccessor<CuttingTask>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BladeSharpnessScore'
     */
    readonly bladeSharpnessScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSafetyCompliant'
     */
    readonly isSafetyCompliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenanceDate'
     */
    readonly lastMaintenanceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Manufacturer'
     */
    readonly manufacturer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskId'
     */
    readonly taskId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToolId'
     */
    readonly toolId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ToolType'
     */
    readonly toolType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CuttingTool, CuttingTool.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CuttingTool.Props = keyof CuttingTool.Props,
  > = $Osdk.Instance<CuttingTool, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CuttingTool.Props = keyof CuttingTool.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CuttingTool extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CuttingTool';
  primaryKeyApiName: 'toolId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CuttingTool.ObjectSet;
    props: CuttingTool.Props;
    linksType: CuttingTool.Links;
    strictProps: CuttingTool.StrictProps;
    requiredProps: 'toolId';
    apiName: 'CuttingTool';
    description: 'A rotary cutter, cutting machine, shear, or similar tool used in garment cutting operations, tracked for safety and maintenance.';
    displayName: 'Cutting Tool';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      usedByTask: $ObjectMetadata.Link<CuttingTask, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'toolId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BladeSharpnessScore'
       */
      bladeSharpnessScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSafetyCompliant'
       */
      isSafetyCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenanceDate'
       */
      lastMaintenanceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Manufacturer'
       */
      manufacturer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskId'
       */
      taskId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToolId'
       */
      toolId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToolType'
       */
      toolType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CuttingTool';
    status: 'ACTIVE';
    titleProperty: 'toolId';
    type: 'object';
    visibility: undefined;
  };
}

export const CuttingTool = {
  type: 'object',
  apiName: 'CuttingTool',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'toolId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CuttingTool',
  },
} satisfies CuttingTool & { internalDoNotUseMetadata: { rid: string } } as CuttingTool;
