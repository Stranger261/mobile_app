import { LocationType, PlaceDetailProp } from "../configs/types";

class Place {
  id: string;
  title: string;
  imageUrl: string;
  address: string;
  location: LocationType;

  constructor({ title, imageUrl, address, location }: PlaceDetailProp) {
    this.id = `${Date.now()}-${Math.random()}`;
    this.title = title;
    this.imageUrl = imageUrl;
    this.address = address;
    this.location = location;
  }
}

export default Place;
