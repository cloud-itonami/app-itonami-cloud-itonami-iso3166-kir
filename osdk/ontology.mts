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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-kir under ADR-2608130100 and ADR-0093.",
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

export const objProcurementTender = defineObject({
  apiName: "ProcurementTender",
  displayName: "Procurement Tender",
  pluralDisplayName: "Procurement Tenders",
  description: "A public-sector procurement tender issued by the Central Procurement Unit under the Public Procurement Act 2019, classified by AUD threshold tier.",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    thresholdTier: str(),
    estimatedValueAud: dbl(),
    publicationDate: ts(),
    awardBoardRequired: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessRegistration = defineObject({
  apiName: "BusinessRegistration",
  displayName: "Business Registration",
  pluralDisplayName: "Business Registrations",
  description: "A company or business entity registered with the Ministry of Tourism, Commerce, Industry and Cooperatives under the Companies Ordinance Cap10A.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    entityName: str(),
    registrationDate: ts(),
    taxIdentificationNumber: str(),
    foreignOwnershipPercent: dbl(),
    isActive: bool(),
    tenderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForeignInvestmentScreening = defineObject({
  apiName: "ForeignInvestmentScreening",
  displayName: "Foreign Investment Screening",
  pluralDisplayName: "Foreign Investment Screenings",
  description: "A screening record for a foreign investor under the Foreign Investment Act 2018, classifying activity as Reserved, Restricted, or Prohibited.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    activityCategory: str(),
    investorJurisdiction: str(),
    screeningDate: ts(),
    approvalGranted: bool(),
    registrationId: str(),
    referenceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance workflow as modelled by marketentry.phase, tracking progression through statutory gates.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isCompleted: bool(),
    completedAt: ts(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record in the DatomicStore-backed ledger capturing state transitions and governor decisions.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionDescription: str(),
    governorDecision: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteReference = defineObject({
  apiName: "StatuteReference",
  displayName: "Statute Reference",
  pluralDisplayName: "Statute References",
  description: "A citation to a Kiribati statute, regulation, or manual section used as grounding fact in the compliance actor.",
  primaryKeyPropertyApiName: "referenceId",
  titlePropertyApiName: "referenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    referenceId: str(),
    statuteName: str(),
    sectionNumber: str(),
    effectiveDate: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTenderRequiresRegistration = defineLink({
  apiName: "tenderRequiresRegistration",
  one: {
    object: objProcurementTender,
    metadata: {
      apiName: "tenderedRegistrations",
      displayName: "tenderedRegistrations",
      pluralDisplayName: "tenderedRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "tender",
      displayName: "tender",
      pluralDisplayName: "tender",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenderId",
});

export const linkRegistrationSubjectToScreening = defineLink({
  apiName: "registrationSubjectToScreening",
  one: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForeignInvestmentScreening,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkPhaseTracksTender = defineLink({
  apiName: "phaseTracksTender",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementTender,
    metadata: {
      apiName: "tender",
      displayName: "tender",
      pluralDisplayName: "tender",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkLedgerRecordsPhase = defineLink({
  apiName: "ledgerRecordsPhase",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkStatuteGroundsScreening = defineLink({
  apiName: "statuteGroundsScreening",
  one: {
    object: objStatuteReference,
    metadata: {
      apiName: "groundingReferences",
      displayName: "groundingReferences",
      pluralDisplayName: "groundingReferences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForeignInvestmentScreening,
    metadata: {
      apiName: "screening",
      displayName: "screening",
      pluralDisplayName: "screening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "referenceId",
});

export const actionPublishTenderNotice = defineCreateObjectAction({
  objectType: objProcurementTender,
  apiName: "publish-tender-notice",
  displayName: "Publish Tender Notice",
  description: "Publishes a new procurement tender notice, classifying it by AUD threshold tier and determining whether a Central Contract Award Board is required under s.17.",
  status: "active",
  parameterConfiguration: {
    tenderId: reqStr(),
    tenderTitle: reqStr(),
    thresholdTier: reqStr(),
    estimatedValueAud: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBusinessEntity = defineCreateObjectAction({
  objectType: objBusinessRegistration,
  apiName: "register-business-entity",
  displayName: "Register Business Entity",
  description: "Registers a new business entity with MTCIC under the Companies Ordinance Cap10A and assigns a Tax Division TIN.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    entityName: reqStr(),
    registrationDate: reqTs(),
    taxIdentificationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductForeignInvestmentScreen = defineCreateObjectAction({
  objectType: objForeignInvestmentScreening,
  apiName: "conduct-foreign-investment-screen",
  displayName: "Conduct Foreign Investment Screen",
  description: "Initiates a screening under the Foreign Investment Act 2018 to classify a proposed activity as Reserved, Restricted, or Prohibited.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    activityCategory: reqStr(),
    investorJurisdiction: reqStr(),
    screeningDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Marks the current compliance phase as completed and advances the workflow to the next statutory gate.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the DatomicStore-backed audit ledger recording a governor decision or state transition.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionDescription: reqStr(),
    governorDecision: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStatuteCitation = defineCreateObjectAction({
  objectType: objStatuteReference,
  apiName: "verify-statute-citation",
  displayName: "Verify Statute Citation",
  description: "Verifies a statute or manual citation against the Kiribati dossier to confirm accuracy and currency.",
  status: "active",
  parameterConfiguration: {
    referenceId: reqStr(),
    statuteName: reqStr(),
    sectionNumber: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
