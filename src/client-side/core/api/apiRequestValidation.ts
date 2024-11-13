import { IResponse, isInfo, isNode } from "~/core/api/types/responses";
import { subDomains } from "~/constants/server";
import { initResponseParser } from "~/core/MultiTabSystem/parseResponse";

function baseResponseValidation (response) {
  return (response && response.status && response.status === 200 && response.data);
}
export function valueValidation (response:IResponse) {
  if (!baseResponseValidation(response)) {
    return null;
  }
  if (response.data.result[1].Failed === false) {
    return response.data.result[0];
  }
}
export function tripleByPathValidation (response:IResponse) {
  if (response && response.data) {
    const sucsess = response.data.result.pop();
    return ((sucsess === 0)) ? response.data.result : null;
  }
  return null;
}

export function validateNodeResponse (response) {
  if (response && response.status && response.status === 200) {
    const node = response.data.result[0];
    if (!isNode(node)) {
      return false;
    }
    return node;
  }
  return false;
};

export function execLanguagesValidation (response) {
  if (response && response.data && response.data.result && response.data.result[0]) {
    return response.data.result[0];
  }
  return null;
}

export function emptyValueValidation (response) {
  if (response && response.data.result[0]) {
    return response.data.result[0];
  }
  else {
    return null;
  }
}

export function infoValidation (response) {
  if (response && isInfo(response.data)) {
    return response.data;
  }
  return null;
}

export function nodeValidation (response) {
  if (response && response.data) {
    const node = response.data.result[0];
    if (isNode(node)) {
      return node;
    }
  }
  return null;
}

export function execEnvironmentValidation (response) {
  if (!response || !response.status || response.status !== 200 || !response.data.result[0]) {
    return null;
  }
  const domains = {};
  const variables = {};

  response.data.result[0][0].valueText.values.forEach((variable) => {
    variables[variable.cod] = variable.desc[0];
  });
  response.data.result[0][1].valueText.values.forEach((domain) => {
    domains[domain.cod] = domain.desc[0];
  });
  return { domains, variables };
}

export interface IAPIDomains {
  root: string,
  assets: string,
  downloads: string,
  images: string
}
