class updateItem {
  body = {};

  constructor(body) {
    this.body = body;
  }

  createNewMovie(movie, publisher, duration, release, genres) {
    return (this.body = { movie, publisher, duration, release, genres });
  }
}

export default updateItem;
