<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::table('dimop_requests',function(Blueprint $t){
            $t->string('crm_state',32)->default('sandbox')->index();
            $t->string('crm_lead_id',140)->nullable();
            $t->string('crm_task_id',140)->nullable();
            $t->string('crm_error',80)->nullable();
        });
    }
    public function down(): void {
        Schema::table('dimop_requests',function(Blueprint $t){
            $t->dropIndex(['crm_state']);
            $t->dropColumn(['crm_state','crm_lead_id','crm_task_id','crm_error']);
        });
    }
};
