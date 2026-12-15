import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishTenderNotice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    awardBoardRequired: {
      displayName: 'AwardBoardRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    estimatedValueAud: {
      displayName: 'EstimatedValueAud';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tenderId: {
      displayName: 'TenderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderTitle: {
      displayName: 'TenderTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdTier: {
      displayName: 'ThresholdTier';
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
   * Publishes a new procurement tender notice, classifying it by AUD threshold tier and determining whether a Central Contract Award Board is required under s.17.
   */
  export interface Params {
    readonly awardBoardRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedValueAud: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tenderId: ActionParam.PrimitiveType<'string'>;

    readonly tenderTitle: ActionParam.PrimitiveType<'string'>;

    readonly thresholdTier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a new procurement tender notice, classifying it by AUD threshold tier and determining whether a Central Contract Award Board is required under s.17.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishTenderNotice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishTenderNotice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a new procurement tender notice, classifying it by AUD threshold tier and determining whether a Central Contract Award Board is required under s.17.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [awardBoardRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedValueAud
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publicationDate]
 * @param {ActionParam.PrimitiveType<"string">} tenderId
 * @param {ActionParam.PrimitiveType<"string">} tenderTitle
 * @param {ActionParam.PrimitiveType<"string">} thresholdTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishTenderNotice extends ActionDefinition<publishTenderNotice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishTenderNotice';
    description: 'Publishes a new procurement tender notice, classifying it by AUD threshold tier and determining whether a Central Contract Award Board is required under s.17.';
    displayName: 'Publish Tender Notice';
    modifiedEntities: {
      ProcurementTender: {
        created: true;
        modified: false;
      };
    };
    parameters: publishTenderNotice.ParamsDefinition;
    rid: 'ri.action.publish-tender-notice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-tender-notice';

    signatures: publishTenderNotice.Signatures;
  };
  apiName: 'publishTenderNotice';
  type: 'action';
  unsanitizedApiName: 'publish-tender-notice';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishTenderNotice: publishTenderNotice = {
  apiName: 'publishTenderNotice',
  type: 'action',
  unsanitizedApiName: 'publish-tender-notice',
  osdkMetadata: $osdkMetadata,
};
