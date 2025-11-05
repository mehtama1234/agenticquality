import React from 'react';
import { BenchmarkSuite } from '../../src/components/benchmarks/BenchmarkSuite';

/**
 * Benchmarks Dashboard - Wrapper component for benchmark management
 * 
 * This dashboard provides comprehensive benchmark analysis including:
 * - Performance benchmarks and leaderboards
 * - Comparative model analysis
 * - Benchmark execution and results
 * - Historical performance tracking
 */
export default function Benchmarks() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Benchmarks</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Performance benchmarks, leaderboards, and comparative analysis for AI models
        </p>
      </div>
      
      <BenchmarkSuite />
    </div>
  );
}