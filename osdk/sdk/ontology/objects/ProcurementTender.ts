import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BusinessRegistration } from './BusinessRegistration.js';
import type { CompliancePhase } from './CompliancePhase.js';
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

export namespace ProcurementTender {
  export type PropertyKeys =
    | 'awardBoardRequired'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedValueAud'
    | 'executionMode'
    | 'governanceStatus'
    | 'phaseId'
    | 'publicationDate'
    | 'tenderId'
    | 'tenderTitle'
    | 'thresholdTier'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly tender: $SingleLinkAccessor<CompliancePhase>;
    readonly tenderedRegistrations: BusinessRegistration.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AwardBoardRequired'
     */
    readonly awardBoardRequired: $PropType['boolean'] | undefined;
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
     *   display name: 'EstimatedValueAud'
     */
    readonly estimatedValueAud: $PropType['double'] | undefined;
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
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationDate'
     */
    readonly publicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderId'
     */
    readonly tenderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TenderTitle'
     */
    readonly tenderTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThresholdTier'
     */
    readonly thresholdTier: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProcurementTender, ProcurementTender.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementTender.Props = keyof ProcurementTender.Props,
  > = $Osdk.Instance<ProcurementTender, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementTender.Props = keyof ProcurementTender.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementTender extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementTender';
  primaryKeyApiName: 'tenderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementTender.ObjectSet;
    props: ProcurementTender.Props;
    linksType: ProcurementTender.Links;
    strictProps: ProcurementTender.StrictProps;
    requiredProps: 'tenderId';
    apiName: 'ProcurementTender';
    description: 'A public-sector procurement tender issued by the Central Procurement Unit under the Public Procurement Act 2019, classified by AUD threshold tier.';
    displayName: 'Procurement Tender';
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
      tender: $ObjectMetadata.Link<CompliancePhase, false>;
      tenderedRegistrations: $ObjectMetadata.Link<BusinessRegistration, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tenderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AwardBoardRequired'
       */
      awardBoardRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EstimatedValueAud'
       */
      estimatedValueAud: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationDate'
       */
      publicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderId'
       */
      tenderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderTitle'
       */
      tenderTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThresholdTier'
       */
      thresholdTier: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProcurementTender';
    status: 'ACTIVE';
    titleProperty: 'tenderId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementTender = {
  type: 'object',
  apiName: 'ProcurementTender',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tenderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementTender',
  },
} satisfies ProcurementTender & { internalDoNotUseMetadata: { rid: string } } as ProcurementTender;
