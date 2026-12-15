export function jsonResponse(data, status = 200, headers = {}) {
  return Response.json(data, {
    status,

    headers: {
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

export function successResponse(data, status = 200) {
  return jsonResponse(
    {
      success: true,
      data,
    },
    status,
  );
}

export function errorResponse(
  message,
  status = 400,
  code = "BAD_REQUEST",
  headers = {},
) {
  return jsonResponse(
    {
      success: false,

      error: {
        code,
        message,
      },
    },
    status,
    headers,
  );
}

export function methodNotAllowed(allowedMethods) {
  return errorResponse("HTTP method not allowed.", 405, "METHOD_NOT_ALLOWED", {
    Allow: allowedMethods.join(", "),
  });
}
