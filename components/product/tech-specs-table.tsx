"use client";

import { motion } from "framer-motion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface TechSpecsTableProps {
  columns: string[];
  rows: string[][];
}

export function TechSpecsTable({ columns, rows }: TechSpecsTableProps) {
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
            Technical Specifications
          </h2>
          <p className="text-center text-charcoal-gray mb-12 max-w-3xl mx-auto">
            Detailed technical data for informed decision-making
          </p>

          <div className="max-w-5xl mx-auto">
            <div className="relative rounded-xl overflow-hidden shadow-lg border border-gray-200">
              <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-gray-200/50 to-transparent pointer-events-none md:hidden z-10" />
              <div className="absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-gray-200/50 to-transparent pointer-events-none md:hidden z-10" />

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b-2 border-brand-teal/20">
                      {columns.map((column, index) => (
                        <TableHead
                          key={index}
                          className={`
                            ${index === 0 ? 'font-bold' : ''}
                            bg-brand-teal text-white py-4 px-6
                            first:rounded-tl-none last:rounded-tr-none
                            whitespace-nowrap
                          `}
                        >
                          {column}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((row, rowIndex) => (
                      <TableRow
                        key={rowIndex}
                        className={`
                          ${rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50/70'}
                          hover:bg-brand-teal/5 transition-colors
                        `}
                      >
                        {row.map((cell, cellIndex) => (
                          <TableCell
                            key={cellIndex}
                            className={`
                              py-4 px-6
                              ${cellIndex === 0 ? 'font-semibold text-deep-blue' : 'text-charcoal-gray'}
                              whitespace-nowrap
                            `}
                          >
                            {cell}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
