import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateSelectorRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activationTimestamp: {
      displayName: 'ActivationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    matchConfidence: {
      displayName: 'MatchConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    revisionLabel: {
      displayName: 'RevisionLabel';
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
   * Promotes a selector revision to active status, deactivating the previous revision.
   */
  export interface Params {
    readonly activationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly matchConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly revisionLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a selector revision to active status, deactivating the previous revision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateSelectorRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateSelectorRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a selector revision to active status, deactivating the previous revision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} activationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"double">} [matchConfidence]
 * @param {ActionParam.PrimitiveType<"string">} revisionLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateSelectorRevision extends ActionDefinition<activateSelectorRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSelectorRevision';
    description: 'Promotes a selector revision to active status, deactivating the previous revision.';
    displayName: 'Activate Selector Revision';
    modifiedEntities: {
      SelectorRevision: {
        created: true;
        modified: false;
      };
    };
    parameters: activateSelectorRevision.ParamsDefinition;
    rid: 'ri.action.activate-selector-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-selector-revision';

    signatures: activateSelectorRevision.Signatures;
  };
  apiName: 'activateSelectorRevision';
  type: 'action';
  unsanitizedApiName: 'activate-selector-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateSelectorRevision: activateSelectorRevision = {
  apiName: 'activateSelectorRevision',
  type: 'action',
  unsanitizedApiName: 'activate-selector-revision',
  osdkMetadata: $osdkMetadata,
};
