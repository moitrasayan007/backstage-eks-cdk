# ${{ values.name }}

${{ values.description | default('EKS cluster via AWS CDK') }}

## What this creates

- VPC with two AZs and a single NAT gateway
- EKS cluster with a default node group

## Prerequisites

- Node.js 18+
- AWS credentials in your environment
- AWS CDK bootstrap in the target account and region

## Usage

```bash
npm install
npm run build
npm run synth
npm run deploy
```

## Configuration

You can override defaults with CDK context values:

```bash
npm run cdk -- -c clusterName=my-eks-cluster -c kubernetesVersion=1.29
```
