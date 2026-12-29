/*
  Warnings:

  - You are about to drop the column `photo` on the `Contact` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Contact" DROP COLUMN "photo",
ADD COLUMN     "photoPublicId" TEXT,
ADD COLUMN     "photoUrl" TEXT;
