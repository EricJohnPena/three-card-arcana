import { successResponse, methodNotAllowed } from "../server/utils/http.js";

export default {
  fetch(request) {
    if (request.method !== "GET") {
      return methodNotAllowed(["GET"]);
    }

    return successResponse({
      service: "Three-Card Arcana API",
      status: "healthy",
      timestamp: new Date().toISOString(),
    });
  },
};
