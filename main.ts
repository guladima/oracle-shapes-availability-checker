import { ConfigFileAuthenticationDetailsProvider } from "oci-common";
import { ComputeClient, type models, type requests } from "oci-core";
import { IdentityClient } from "oci-identity";
import select from "@inquirer/select";

// By default, the config file should be located at `~/.oci/config`
const provider = new ConfigFileAuthenticationDetailsProvider();
console.log("Provider...OK!");
const compartmentId = provider.getTenantId();

const shapes: models.CreateCapacityReportShapeAvailabilityDetails[] = [
  {
    instanceShape: "VM.Standard.A1.Flex",
    instanceShapeConfig: {
      memoryInGBs: 24, // 6, 8, 12, 24
      ocpus: 4, // 1, 2, 3, 4
    },
  },
  {
    instanceShape: "VM.Standard.E2.1.Micro",
    instanceShapeConfig: {
      memoryInGBs: 1,
      ocpus: 1,
    },
  },
];

try {
  const computeClient = new ComputeClient({ authenticationDetailsProvider: provider });
  console.log("ComputeClient...OK!");
  const identityClient = new IdentityClient({ authenticationDetailsProvider: provider });
  console.log("IdentityClient..OK!");

  const choices = (await identityClient.listAvailabilityDomains({ compartmentId })).items.map((item) => ({
    value: item.name,
  }));

  const availabilityDomain = await select({
    message: "Select an availability domain",
    choices,
  });

  const createComputeCapacityReportDetails = {
    availabilityDomain,
    compartmentId,
    shapeAvailabilities: shapes,
  };

  const createComputeCapacityReportRequest: requests.CreateComputeCapacityReportRequest = {
    createComputeCapacityReportDetails,
  };

  const createComputeCapacityReportResponse = await computeClient.createComputeCapacityReport(
    createComputeCapacityReportRequest
  );

  console.log(createComputeCapacityReportResponse.computeCapacityReport.shapeAvailabilities);
} catch (error) {
  console.log("createComputeCapacityReport Failed with error  " + error);
}
