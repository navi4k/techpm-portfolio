
/**
 * Hasura GraphQL Client Configuration
 * Endpoint: https://api.effipm.cloud/v1/graphql
 */

const HASURA_URL = 'https://api.effipm.cloud/v1/graphql';
const HASURA_ADMIN_SECRET = 'devsecret'; // Provided as temporary admin secret

/**
 * Executes a GraphQL query against the production Hasura instance.
 */
export async function queryHasura(query: string, variables: any = {}) {
  try {
    console.log(`📡 Querying production Hasura: ${HASURA_URL}`);

    const response = await fetch(HASURA_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-hasura-admin-secret': HASURA_ADMIN_SECRET,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
    }

    const json = await response.json();
    if (json.errors) {
      throw new Error(json.errors[0]?.message || 'GraphQL Query Error');
    }
    
    return json.data;
  } catch (error: any) {
    console.error('❌ Database Connection Error:', error.message);
    throw error;
  }
}
