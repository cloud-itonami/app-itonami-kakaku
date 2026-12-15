import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestOfferFromUrl {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ingestTimestamp: {
      displayName: 'IngestTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priceAmount: {
      displayName: 'PriceAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Scrapes and ingests a product offer from an external merchant URL using the active selector revision.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priceAmount: ActionParam.PrimitiveType<'double'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Scrapes and ingests a product offer from an external merchant URL using the active selector revision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestOfferFromUrl.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestOfferFromUrl.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Scrapes and ingests a product offer from an external merchant URL using the active selector revision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"double">} priceAmount
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestOfferFromUrl extends ActionDefinition<ingestOfferFromUrl.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestOfferFromUrl';
    description: 'Scrapes and ingests a product offer from an external merchant URL using the active selector revision.';
    displayName: 'Ingest Offer From URL';
    modifiedEntities: {
      Offer: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestOfferFromUrl.ParamsDefinition;
    rid: 'ri.action.ingest-offer-from-url';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-offer-from-url';

    signatures: ingestOfferFromUrl.Signatures;
  };
  apiName: 'ingestOfferFromUrl';
  type: 'action';
  unsanitizedApiName: 'ingest-offer-from-url';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestOfferFromUrl: ingestOfferFromUrl = {
  apiName: 'ingestOfferFromUrl',
  type: 'action',
  unsanitizedApiName: 'ingest-offer-from-url',
  osdkMetadata: $osdkMetadata,
};
