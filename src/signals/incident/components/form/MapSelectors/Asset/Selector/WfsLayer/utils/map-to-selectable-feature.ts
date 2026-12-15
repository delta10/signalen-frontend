import type { LatLngLiteral } from 'leaflet'

import type {
  Feature,
  FeatureStatusType,
} from 'signals/incident/components/form/MapSelectors/types'
import {
  isTemplateString,
  parseTemplateString,
} from 'utils/parseTemplateString'

import type { FeatureType, SelectableFeature } from '../../../../types'

export const mapToSelectableFeature = (
  feature: Feature,
  featureType: FeatureType,
  coordinates: LatLngLiteral,
  featureStatusType?: FeatureStatusType
): SelectableFeature => {
  const { description, typeValue, idField } = featureType
  const configuredId = feature.properties[idField]
  const id = (
    configuredId === 0 || configuredId ? configuredId : feature.id ?? ''
  ).toString()
  const hasTemplate = isTemplateString(description)
  const parsedDescription = hasTemplate
    ? parseTemplateString(description, feature.properties)
    : description
  const label = hasTemplate
    ? parsedDescription
    : [parsedDescription, id].filter(Boolean).join(' - ')

  const selectableFeature = {
    id,
    type: typeValue,
    description: parsedDescription,
    status: featureStatusType?.typeValue,
    label,
    coordinates,
  }

  return selectableFeature
}
