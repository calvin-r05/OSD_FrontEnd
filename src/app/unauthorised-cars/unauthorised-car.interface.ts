export interface UnauthorisedCarInterface {
  _id?: string;
  Registration: string;
  Make?: string;
  Model?: string;
  Colour?: string;
  CarImage?: string;
  Location?: string;
  Notes?: string;
  Clamped: boolean;
  Towed: boolean;
  IncidentTime: string;
  ReportedByEmail: string;
}