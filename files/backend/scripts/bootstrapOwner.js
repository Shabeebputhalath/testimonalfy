import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import '../config/env.js';
import { ownerAuthService } from '../services/ownerAuthService.js';

async function runBootstrap() {
  try {
    await connectDatabase();
    const result = await ownerAuthService.bootstrapOwner();

    console.log('[owner-bootstrap] Sole platform owner initialized successfully.');
    console.log(`[owner-bootstrap] Owner User ID: ${result.ownerId}`);
    console.log(`[owner-bootstrap] Internal Email: ${result.email}`);
    if (result.existingNonOwnerAdminsDetected > 0) {
      console.log(
        `[owner-bootstrap] Note: ${result.existingNonOwnerAdminsDetected} pre-existing admin account(s) were left untouched and do NOT have private owner panel access.`
      );
    }
  } catch (error) {
    console.error(`[owner-bootstrap] Failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runBootstrap();
