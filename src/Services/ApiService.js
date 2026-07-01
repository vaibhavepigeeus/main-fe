import axios from "axios";
import Cookies from 'js-cookie';
axios.defaults.withCredentials = true;
const callAxios = async (options) => {
  try {
    const res = await axios(options, { withCredentials: true });
    return res;
  } catch (error) {
    return {
      isFailed: true,
      status: error.status,
      message: error.message,
    };
  }
};

class ApiService {
  constructor(basePath) {
    this.basePath = basePath;
  }

  prepareFullUrl(url = "") {
    if (url.startsWith("http")) return url;

    return `${this.basePath}${url}`;
  }

  getHeaders(headersOverride = {}) {
    const baseHeaders = {
      "Content-Type": "application/json",
      // Authorization: `Token ${Cookies.get('accessToken', '')}`,
    };
    return {
      ...baseHeaders,
      ...headersOverride,
    };
  }

  getUlrAndHeaders(url, headers) {
    url = this.prepareFullUrl(url);
    headers = this.getHeaders(headers);
    return { url, headers };
  }

  async get(url, headers) {
    return await callAxios({
      ...this.getUlrAndHeaders(url, headers),
      method: "get",
    });
  }

  async post(url, data, headers) {
    const { url: fullUrl, headers: finalHeaders } = this.getUlrAndHeaders(url, headers);
    return await callAxios({
      url: fullUrl,
      method: "post",
      headers: finalHeaders,
      data
    });
  }

  async put(url, data, headers) {
    return await callAxios({
      ...this.getUlrAndHeaders(url, headers),
      method: "get",
      data,
    });
  }

  async delete(url, headers) {
    return await callAxios({
      ...this.getUlrAndHeaders(url, headers),
      method: "get",
    });
  }
}

export default ApiService;
