import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductForeignInvestmentScreen {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityCategory: {
      displayName: 'ActivityCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalGranted: {
      displayName: 'ApprovalGranted';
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
    investorJurisdiction: {
      displayName: 'InvestorJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referenceId: {
      displayName: 'ReferenceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningId: {
      displayName: 'ScreeningId';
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
   * Initiates a screening under the Foreign Investment Act 2018 to classify a proposed activity as Reserved, Restricted, or Prohibited.
   */
  export interface Params {
    readonly activityCategory: ActionParam.PrimitiveType<'string'>;

    readonly approvalGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly investorJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly referenceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a screening under the Foreign Investment Act 2018 to classify a proposed activity as Reserved, Restricted, or Prohibited.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductForeignInvestmentScreen.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductForeignInvestmentScreen.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a screening under the Foreign Investment Act 2018 to classify a proposed activity as Reserved, Restricted, or Prohibited.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activityCategory
 * @param {ActionParam.PrimitiveType<"boolean">} [approvalGranted]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} investorJurisdiction
 * @param {ActionParam.PrimitiveType<"string">} [referenceId]
 * @param {ActionParam.PrimitiveType<"string">} [registrationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductForeignInvestmentScreen extends ActionDefinition<conductForeignInvestmentScreen.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductForeignInvestmentScreen';
    description: 'Initiates a screening under the Foreign Investment Act 2018 to classify a proposed activity as Reserved, Restricted, or Prohibited.';
    displayName: 'Conduct Foreign Investment Screen';
    modifiedEntities: {
      ForeignInvestmentScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductForeignInvestmentScreen.ParamsDefinition;
    rid: 'ri.action.conduct-foreign-investment-screen';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-foreign-investment-screen';

    signatures: conductForeignInvestmentScreen.Signatures;
  };
  apiName: 'conductForeignInvestmentScreen';
  type: 'action';
  unsanitizedApiName: 'conduct-foreign-investment-screen';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductForeignInvestmentScreen: conductForeignInvestmentScreen = {
  apiName: 'conductForeignInvestmentScreen',
  type: 'action',
  unsanitizedApiName: 'conduct-foreign-investment-screen',
  osdkMetadata: $osdkMetadata,
};
