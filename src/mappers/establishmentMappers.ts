// src/mappers/establishmentMappers.ts
import type { Establishment } from '../models/establishment';
import type { EstablishmentType } from '../api/ratingsAPI';

export function mapApiToModel(e: EstablishmentType): Establishment {
  return {
    id: e.FHRSID,
    name: e.BusinessName,
    rating: e.RatingValue,
  };
}
