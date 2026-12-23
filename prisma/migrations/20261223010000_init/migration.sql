-- CreateTable
CREATE TABLE "Campaign" (
    "id" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "applicationDate" TIMESTAMP(3) NOT NULL,
    "label" TEXT,
    "destinationPath" TEXT NOT NULL,
    "notes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Campaign_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnalyticsEvent" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "occurredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "pageId" TEXT,
    "caseStudySlug" TEXT,
    "placement" TEXT,
    "campaignId" TEXT,
    "trafficSource" TEXT,
    "deviceCategory" TEXT,
    "dedupeKey" TEXT NOT NULL,

    CONSTRAINT "AnalyticsEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DailyPageMetric" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "pageId" TEXT NOT NULL,
    "views" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "DailyPageMetric_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DailyCampaignMetric" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "campaignId" TEXT NOT NULL,
    "visits" INTEGER NOT NULL DEFAULT 0,
    "caseStudyViews" INTEGER NOT NULL DEFAULT 0,
    "caseStudyEngaged" INTEGER NOT NULL DEFAULT 0,
    "resumeViews" INTEGER NOT NULL DEFAULT 0,
    "resumeDownloadClicks" INTEGER NOT NULL DEFAULT 0,
    "contactClicks" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "DailyCampaignMetric_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AnalyticsEvent_dedupeKey_key" ON "AnalyticsEvent"("dedupeKey");

-- CreateIndex
CREATE INDEX "AnalyticsEvent_occurredAt_idx" ON "AnalyticsEvent"("occurredAt");

-- CreateIndex
CREATE INDEX "AnalyticsEvent_name_occurredAt_idx" ON "AnalyticsEvent"("name", "occurredAt");

-- CreateIndex
CREATE INDEX "AnalyticsEvent_campaignId_occurredAt_idx" ON "AnalyticsEvent"("campaignId", "occurredAt");

-- CreateIndex
CREATE INDEX "AnalyticsEvent_caseStudySlug_occurredAt_idx" ON "AnalyticsEvent"("caseStudySlug", "occurredAt");

-- CreateIndex
CREATE UNIQUE INDEX "DailyPageMetric_date_pageId_key" ON "DailyPageMetric"("date", "pageId");

-- CreateIndex
CREATE UNIQUE INDEX "DailyCampaignMetric_date_campaignId_key" ON "DailyCampaignMetric"("date", "campaignId");

-- AddForeignKey
ALTER TABLE "DailyCampaignMetric" ADD CONSTRAINT "DailyCampaignMetric_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;
