import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('INTEGRATIONS_API_KEY');
    
    if (!apiKey) {
      throw new Error('INTEGRATIONS_API_KEY not configured');
    }

    // Fetch exchange rate from USD to INR
    const response = await fetch(
      'https://app-9f5q2s385ibl-api-w9Rbo8E7p2b9.gateway.appmedo.com/v6/8192723d20263507156f9754/latest/USD',
      {
        headers: {
          'X-Gateway-Authorization': `Bearer ${apiKey}`,
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Exchange rate API returned ${response.status}`);
    }

    const data = await response.json();

    if (data.result === 'error') {
      throw new Error(`Exchange rate API error: ${data['error-type']}`);
    }

    const inrRate = data.conversion_rates?.INR;

    if (!inrRate) {
      throw new Error('INR rate not found in response');
    }

    return new Response(
      JSON.stringify({
        success: true,
        rate: inrRate,
        base: 'USD',
        target: 'INR',
        lastUpdate: data.time_last_update_utc,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error fetching exchange rate:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
        // Fallback rate
        rate: 83.0,
        base: 'USD',
        target: 'INR',
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200, // Return 200 with fallback rate
      }
    );
  }
});
