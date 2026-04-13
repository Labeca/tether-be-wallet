## Q1 — MongoDB Schema Design 
Describe the schema/collection structure you chose for storing price data. Why did you design it this way? What trade-offs did you consider (e.g. document size, query patterns, indexing)? 

I designed it the way I did because it stores only data that is related to the market cap of a cryptocurrency. The current structure allows really good indexing for possible filters, such as current_price and average_last.


## Q2 — Scheduling Approach 
What library or mechanism did you use for scheduling the pipeline (e.g. node-cron, 
setInterval, a job queue, something else)? Why did you pick that over the alternatives? What would you change if this needed to run across multiple instances?

Node cron, because it is simple to use and filled all the requirements listed for the scheduling.
 
Right now, the script is capable of running in multiple instances, however all instances would basically fetch the same data. Some viable changes:

- Schedule a different time for each instance
- Update the pipeline to update data only for one blockchain; each instance would fetch for one.

## Q3 — Data Quality & Edge Cases 
What data quality issues did you anticipate or encounter? How does your code handle them? 
Give at least two concrete examples. 

- I anticipated data that were anomalies or stale, from gecko; my code ignores the records that indicate these problems through the keys `is_anomaly` and `is_stale`

## Q4 — Hyperswarm RPC - Optional 
Had you used Hyperswarm RPC (or any Holepunch libraries) before this task? Describe 
briefly how you approached learning / integrating it. What surprised you or what would you do 
differently next time? 

Never used before, the first thing I did was to understand the differences that it had from http, the second was to read the documentation, and finally I started coding the solution. One thing I would do differently is probably adding a middleware to handle payload validation.

## Q5 — Testing Strategy 
Describe your testing approach. What did you prioritise testing and why? If you had more 
time, what additional tests would you add? 

## Q6 — Production Readiness 
If this service were going to production, what would you add or change? Think about: error 
handling, logging, monitoring, deployment, scaling, security.
- Improve error handling both for fetching data from gecko and mongodb
- Add telemetry data and dashboard to monitor app health.
- Create a standard log format for the application.
- Create a pipeline (gitlab or github) to build and deploy the application.
- Split RPC and Scheduling in different projects/servers.
- Improve contract validation in RPC APIs

## Q7 — Dependencies & Tooling 
List the key npm packages you used (beyond the ones specified in the requirements). For 
each one, briefly explain why you chose it over alternatives.

Used only the ones listed on the requirements.
