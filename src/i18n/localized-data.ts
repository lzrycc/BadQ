import type { GuideRecord } from '~/data/guides';
import { guides } from '~/data/guides';
import { faqs } from '~/data/faq';
import type { FaqRecord } from '~/data/faq';
import { faqsFr } from '~/data/faq.fr';
import { faqsDe } from '~/data/faq.de';
import { faqsEs } from '~/data/faq.es';
import { faqsIt } from '~/data/faq.it';
import { faqsPt } from '~/data/faq.pt';
import { faqsRu } from '~/data/faq.ru';
import { faqsCs } from '~/data/faq.cs';
import { faqsDa } from '~/data/faq.da';
import { faqsNl } from '~/data/faq.nl';
import { faqsNo } from '~/data/faq.no';
import { faqsPl } from '~/data/faq.pl';
import { faqsSv } from '~/data/faq.sv';
import { faqsAr } from '~/data/faq.ar';
import { faqsEl } from '~/data/faq.el';
import { faqsFi } from '~/data/faq.fi';
import { faqsRo } from '~/data/faq.ro';
import { faqsTh } from '~/data/faq.th';
import { faqsTr } from '~/data/faq.tr';
import { faqsHr } from '~/data/faq.hr';
import { faqsHu } from '~/data/faq.hu';
import { faqsSk } from '~/data/faq.sk';
import { faqsBg } from '~/data/faq.bg';
import { faqsSl } from '~/data/faq.sl';
import { faqsSr } from '~/data/faq.sr';
import { faqsId } from '~/data/faq.id';
import { faqsHe } from '~/data/faq.he';
import { faqsMs } from '~/data/faq.ms';
import { faqsLt } from '~/data/faq.lt';
import { faqsLv } from '~/data/faq.lv';
import { faqsEt } from '~/data/faq.et';
import { faqsTl } from '~/data/faq.tl';

export function getGuidesForLang(_lang: string | undefined): GuideRecord[] {
  return guides;
}

const faqsByLang: Record<string, FaqRecord[]> = {
  en: faqs,
  fr: faqsFr,
  de: faqsDe,
  es: faqsEs,
  it: faqsIt,
  pt: faqsPt,
  ru: faqsRu,
  cs: faqsCs,
  da: faqsDa,
  nl: faqsNl,
  no: faqsNo,
  pl: faqsPl,
  sv: faqsSv,
  ar: faqsAr,
  el: faqsEl,
  fi: faqsFi,
  ro: faqsRo,
  th: faqsTh,
  tr: faqsTr,
  hr: faqsHr,
  hu: faqsHu,
  sk: faqsSk,
  bg: faqsBg,
  sl: faqsSl,
  sr: faqsSr,
  id: faqsId,
  he: faqsHe,
  ms: faqsMs,
  lt: faqsLt,
  lv: faqsLv,
  et: faqsEt,
  tl: faqsTl,
};

export function getFaqsForLang(lang: string | undefined): FaqRecord[] {
  return (lang ? faqsByLang[lang] : undefined) ?? faqs;
}
