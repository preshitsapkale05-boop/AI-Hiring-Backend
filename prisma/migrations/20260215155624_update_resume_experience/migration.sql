/*
  Warnings:

  - You are about to drop the column `experienceRequired` on the `Job` table. All the data in the column will be lost.
  - You are about to drop the column `experience` on the `Resume` table. All the data in the column will be lost.
  - Added the required column `minExperienceYears` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `requiredQualification` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `requiredSkills` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `experienceYears` to the `Resume` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Job" DROP COLUMN "experienceRequired",
ADD COLUMN     "minExperienceYears" INTEGER NOT NULL,
ADD COLUMN     "requiredQualification" TEXT NOT NULL,
ADD COLUMN     "requiredSkills" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Resume" DROP COLUMN "experience",
ADD COLUMN     "experienceYears" INTEGER NOT NULL;
