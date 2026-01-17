import * as cdk from 'aws-cdk-lib';
import { EksStack } from '../lib/eks-stack';

const app = new cdk.App();

const appName = app.node.tryGetContext('appName') ?? '${{ values.name }}';
const clusterName = app.node.tryGetContext('clusterName') ?? '${{ values.clusterName }}';
const kubernetesVersion =
  app.node.tryGetContext('kubernetesVersion') ?? '${{ values.kubernetesVersion }}';

new EksStack(app, `${appName}-stack`, {
  clusterName,
  kubernetesVersion,
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
