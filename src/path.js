class FetchUrl {
  url;
  path;

  constructor(url, path) {
    this.url = url;
    this.path = path;
  }

  createUrl() {
    return this.url + this.path;
  }
}

export default FetchUrl;
