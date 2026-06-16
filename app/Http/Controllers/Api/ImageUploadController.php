<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Cloudinary\Cloudinary;

class ImageUploadController extends Controller
{
    private function cloudinary()
    {
        return new Cloudinary(config('services.cloudinary.url') ?? env('CLOUDINARY_URL'));
    }

    public function generateSignature(Request $request)
    {
        $timestamp = time();
        $folder = $request->query('folder', 'sigap/posts');

        $params = [
            'timestamp' => $timestamp,
            'folder'    => $folder,
        ];

        ksort($params);

        $stringToSign = '';
        foreach ($params as $key => $value) {
            $stringToSign .= $key . '=' . $value . '&';
        }
        $stringToSign = rtrim($stringToSign, '&');

        $apiSecret = env('CLOUDINARY_API_SECRET');
        $signature = sha1($stringToSign . $apiSecret);

        return response()->json([
            'signature'  => $signature,
            'timestamp'  => $timestamp,
            'api_key'    => env('CLOUDINARY_API_KEY'),
            'cloud_name' => env('CLOUDINARY_CLOUD_NAME'),
            'folder'     => $folder,
            'upload_url' => 'https://api.cloudinary.com/v1_1/' . env('CLOUDINARY_CLOUD_NAME') . '/image/upload'
        ]);
    }

    public function deleteImage(Request $request)
    {
        $request->validate([
            'public_id' => 'required|string',
        ]);

        try {
            $cloudinary = $this->cloudinary();
            $result = $cloudinary->uploadApi()->destroy($request->public_id);

            if ($result['result'] === 'ok') {
                return response()->json(['message' => 'Gambar berhasil dihapus dari Cloudinary.']);
            }

            return response()->json(['message' => 'Gambar tidak ditemukan atau sudah dihapus.'], 404);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Gagal hapus: ' . $e->getMessage()], 500);
        }
    }
}
