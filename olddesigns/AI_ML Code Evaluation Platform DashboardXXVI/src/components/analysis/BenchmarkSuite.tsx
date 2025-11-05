import React from 'react';
import { BenchmarkSuite as BenchmarkSuiteComponent } from '../../src/components/benchmarks/BenchmarkSuite';

/**
 * Benchmark Suite - Wrapper component for benchmark management
 * 
 * This dashboard provides comprehensive benchmark capabilities:
 * - Performance benchmark execution
 * - Model comparison and leaderboards
 * - Historical performance tracking
 * - Benchmark result analysis and insights
 */
export default function BenchmarkSuite() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Benchmark Suite</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Execute, analyze, and compare performance benchmarks across AI models
        </p>
      </div>
      
      <BenchmarkSuiteComponent />
    </div>
  );
}