"use client";

import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { glossary } from "@/src/data/glossary";
import { BookOpen } from "lucide-react";

interface TabContent {
  heading: string;
  subheading: string;
  description: string;
  features: string[];
}

interface TabData {
  title: string;
  content: TabContent[];
}

interface DeepDiveTabsProps {
  tabs: TabData[];
}

function wrapTermsWithHoverCard(text: string, usedTerms: Set<string>): React.ReactNode {
  const glossaryTerms = Object.keys(glossary);
  const sortedTerms = glossaryTerms.sort((a, b) => b.length - a.length);

  let result: React.ReactNode[] = [];
  let remainingText = text;
  let keyIndex = 0;

  while (remainingText.length > 0) {
    let foundMatch = false;

    for (const term of sortedTerms) {
      const regex = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      const match = remainingText.match(regex);

      if (match && match.index !== undefined) {
        const matchedTerm = match[0];
        const termKey = term.toLowerCase();

        if (match.index > 0) {
          result.push(remainingText.slice(0, match.index));
        }

        if (!usedTerms.has(termKey)) {
          usedTerms.add(termKey);
          const termData = glossary[termKey];

          result.push(
            <HoverCard key={`hc-${keyIndex++}`} openDelay={200} closeDelay={100}>
              <HoverCardTrigger asChild>
                <span className="cursor-help border-b border-dashed border-brand-teal text-brand-teal font-medium">
                  {matchedTerm}
                </span>
              </HoverCardTrigger>
              <HoverCardContent className="w-80" side="top">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-brand-teal" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-deep-blue mb-1">
                      {termData.term}
                    </h4>
                    <p className="text-xs text-charcoal-gray leading-relaxed">
                      {termData.definition}
                    </p>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
          );
        } else {
          result.push(matchedTerm);
        }

        remainingText = remainingText.slice(match.index + matchedTerm.length);
        foundMatch = true;
        break;
      }
    }

    if (!foundMatch) {
      result.push(remainingText);
      break;
    }
  }

  return result;
}

function FeatureItem({ feature, usedTerms }: { feature: string; usedTerms: Set<string> }) {
  return (
    <li className="flex items-start gap-2 text-sm">
      <span className="text-brand-orange mt-1 flex-shrink-0">&#9679;</span>
      <span className="text-charcoal-gray">{wrapTermsWithHoverCard(feature, usedTerms)}</span>
    </li>
  );
}

export function DeepDiveTabs({ tabs }: DeepDiveTabsProps) {
  const usedTermsPerTab: Map<string, Set<string>> = new Map();

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-deep-blue">
            Comprehensive Product Guide
          </h2>
          <p className="text-center text-charcoal-gray mb-12 max-w-3xl mx-auto">
            Detailed technical information about our product portfolio
          </p>

          <Tabs defaultValue={tabs[0]?.title || "tab-0"} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-8 bg-white border">
              {tabs.map((tab, index) => (
                <TabsTrigger
                  key={index}
                  value={tab.title}
                  className="text-sm data-[state=active]:bg-brand-teal data-[state=active]:text-white data-[state=active]:shadow-none"
                >
                  {tab.title}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab, tabIndex) => {
              if (!usedTermsPerTab.has(tab.title)) {
                usedTermsPerTab.set(tab.title, new Set());
              }
              const usedTerms = usedTermsPerTab.get(tab.title)!;

              return (
                <TabsContent key={tabIndex} value={tab.title}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tab.content.map((content, contentIndex) => (
                      <motion.div
                        key={contentIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: contentIndex * 0.1 }}
                      >
                        <Card className="h-full hover:shadow-lg transition-shadow border-t-4 border-t-brand-teal">
                          <CardHeader>
                            <CardTitle className="text-deep-blue">{content.heading}</CardTitle>
                            <CardDescription className="text-sm italic text-vivid-teal">
                              {content.subheading}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-charcoal-gray mb-4">
                              {wrapTermsWithHoverCard(content.description, usedTerms)}
                            </p>
                            <ul className="space-y-2">
                              {content.features.map((feature, featureIndex) => (
                                <FeatureItem
                                  key={featureIndex}
                                  feature={feature}
                                  usedTerms={usedTerms}
                                />
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
