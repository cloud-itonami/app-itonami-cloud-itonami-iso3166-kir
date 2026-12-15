import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ForeignInvestmentScreening } from './ForeignInvestmentScreening.js';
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

export namespace StatuteReference {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'referenceId'
    | 'sectionNumber'
    | 'statuteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly groundingReferences: ForeignInvestmentScreening.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferenceId'
     */
    readonly referenceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SectionNumber'
     */
    readonly sectionNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteName'
     */
    readonly statuteName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StatuteReference, StatuteReference.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteReference.Props = keyof StatuteReference.Props,
  > = $Osdk.Instance<StatuteReference, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteReference.Props = keyof StatuteReference.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatuteReference extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatuteReference';
  primaryKeyApiName: 'referenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatuteReference.ObjectSet;
    props: StatuteReference.Props;
    linksType: StatuteReference.Links;
    strictProps: StatuteReference.StrictProps;
    requiredProps: 'referenceId';
    apiName: 'StatuteReference';
    description: 'A citation to a Kiribati statute, regulation, or manual section used as grounding fact in the compliance actor.';
    displayName: 'Statute Reference';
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
      groundingReferences: $ObjectMetadata.Link<ForeignInvestmentScreening, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'referenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceId'
       */
      referenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionNumber'
       */
      sectionNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteName'
       */
      statuteName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.StatuteReference';
    status: 'ACTIVE';
    titleProperty: 'referenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatuteReference = {
  type: 'object',
  apiName: 'StatuteReference',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'referenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatuteReference',
  },
} satisfies StatuteReference & { internalDoNotUseMetadata: { rid: string } } as StatuteReference;
