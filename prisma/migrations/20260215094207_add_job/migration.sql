/*
  Warnings:

  - Added the required column `description` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `experienceRequired` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `location` to the `Job` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "experienceRequired" TEXT NOT NULL,
ADD COLUMN     "location" TEXT NOT NULL;
