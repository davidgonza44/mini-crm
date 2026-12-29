/*
  Warnings:

  - Added the required column `resourceType` to the `Attachment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Attachment" ADD COLUMN     "resourceType" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "CloudinaryDeletionJob" ALTER COLUMN "status" SET DEFAULT 'PENDING';
