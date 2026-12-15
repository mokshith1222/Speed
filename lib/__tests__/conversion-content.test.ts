import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CONVERSION_PAIRS, convert, formatConversion, formatFixed } from '../conversion-engine';
import { PAIR_CONTENT } from '../conversion-content';

describe('conversion-content SEO and calculation integrity', () => {
  it('provides unique metadata and complete educational content for every conversion pair', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();

    for (const pair of CONVERSION_PAIRS) {
      const content = PAIR_CONTENT[pair.slug];
      assert.ok(content, `Missing SEO content for ${pair.slug}`);
      assert.ok(!titles.has(content.seoTitle), `Duplicate SEO title: ${content.seoTitle}`);
      assert.ok(!descriptions.has(content.seoDescription), `Duplicate SEO description: ${content.seoDescription}`);
      titles.add(content.seoTitle);
      descriptions.add(content.seoDescription);

      assert.ok(content.seoTitle.length >= 35 && content.seoTitle.length <= 65, `Title length check failed for ${pair.slug}: ${content.seoTitle.length}`);
      assert.ok(content.seoDescription.length >= 110 && content.seoDescription.length <= 165, `Description length check failed for ${pair.slug}: ${content.seoDescription.length}`);
      assert.ok(!content.seoDescription.includes(') ('), `Double parentheses in description for ${pair.slug}`);
      assert.ok(content.workedExamples.length >= 2, `Expected >=2 worked examples for ${pair.slug}`);
      assert.ok(content.faqs.length >= 2, `Expected >=2 FAQs for ${pair.slug}`);
      assert.ok(content.applications.length >= 2, `Expected >=2 applications for ${pair.slug}`);
    }
  });

  it('includes all required Search Console answers in kmh-to-mph and mph-to-kmh', () => {
    const kmhContent = PAIR_CONTENT['kmh-to-mph'];
    for (const v of [32, 150, 250, 30, 18, 20]) {
      assert.ok(kmhContent.quickValues.includes(v), `kmh-to-mph quickValues missing ${v}`);
    }

    const mphContent = PAIR_CONTENT['mph-to-kmh'];
    for (const v of [10, 20, 45, 60]) {
      assert.ok(mphContent.quickValues.includes(v), `mph-to-kmh quickValues missing ${v}`);
    }

    // Verify worked example outputs match convert()
    for (const example of kmhContent.workedExamples) {
      const val = convert(example.input, 'kmh', 'mph');
      const lastStep = example.steps[example.steps.length - 1];
      assert.ok(lastStep.includes(formatConversion(val, 4)));
      assert.ok(lastStep.includes(formatFixed(val, 2)));
    }

    for (const example of mphContent.workedExamples) {
      const val = convert(example.input, 'mph', 'kmh');
      const lastStep = example.steps[example.steps.length - 1];
      assert.ok(lastStep.includes(formatConversion(val, 4)));
      assert.ok(lastStep.includes(formatFixed(val, 2)));
    }
  });
});
