<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('dimop_requests', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->string('program', 8);
            $t->string('settlement', 8);
            $t->string('partner', 32)->nullable();
            $t->string('status')->default('pending_approval');
            $t->text('contact_encrypted');
            $t->json('items');
            $t->unsignedBigInteger('net');
            $t->unsignedBigInteger('gross');
            $t->unsignedBigInteger('extra_gross');
            $t->boolean('has_attachment')->default(false);
            $t->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('dimop_requests'); }
};
