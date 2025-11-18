<?php

namespace App\Http\Controllers;

abstract class Controller
{
    protected function respondSuccess(string $message, $data = [], $status = 200)  {
        $response = response()->json([
            'status' => true,
            'message' => $message,
            'data' => $data,
        ], $status);
        return $response;
    }

    protected function respondError(string $message,int $code = 400) {
        return response()->json([
            'status' => false,
            'message' => $message,
        ], $code);
    }
}
