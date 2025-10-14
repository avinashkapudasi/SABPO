export class Service {
    constructor(id, title, description, icon, image) {
      this.id = id;
      this.title = title;
      this.description = description;
      this.icon = icon;
      this.image = image;
    }
  
    static fromJSON(json) {
        return new Service(
        json.id,
        json.title,
        json.description,
        json.icon,
        json.image
      );
    }
  
    static fromJSONArray(jsonArray) {
      return jsonArray.map(json => Service.fromJSON(json));
    }
  }