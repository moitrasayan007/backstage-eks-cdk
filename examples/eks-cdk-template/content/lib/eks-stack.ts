import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as eks from 'aws-cdk-lib/aws-eks';

interface EksStackProps extends cdk.StackProps {
  clusterName: string;
  kubernetesVersion: string;
}

const versionMap: Record<string, eks.KubernetesVersion> = {
  '1.27': eks.KubernetesVersion.V1_27,
  '1.28': eks.KubernetesVersion.V1_28,
  '1.29': eks.KubernetesVersion.V1_29,
  '1.30': eks.KubernetesVersion.V1_30,
};

export class EksStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: EksStackProps) {
    super(scope, id, props);

    const vpc = new ec2.Vpc(this, 'EksVpc', {
      maxAzs: 2,
      natGateways: 1,
    });

    const kubernetesVersion =
      versionMap[props.kubernetesVersion] ?? eks.KubernetesVersion.V1_29;

    new eks.Cluster(this, 'EksCluster', {
      clusterName: props.clusterName,
      version: kubernetesVersion,
      vpc,
      defaultCapacity: 2,
      defaultCapacityInstance: new ec2.InstanceType('t3.medium'),
    });
  }
}
