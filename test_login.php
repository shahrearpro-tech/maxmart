<?php
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

$u = User::where('email', 'testuser@nexmart.com')->first();
if (!$u) {
    $u = new User();
}
$u->name = 'Real Test';
$u->email = 'testuser@nexmart.com';
$u->password = Hash::make('password123');
$u->role = 'user';
$u->save();

if (Auth::attempt(['email' => 'testuser@nexmart.com', 'password' => 'password123'])) {
    echo "SUCCESS_LOGIN\n";
} else {
    echo "FAIL_LOGIN\n";
}
