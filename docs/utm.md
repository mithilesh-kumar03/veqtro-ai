# VEQTRO Outbound UTM Tracking Scheme

Use this exact parameter convention on every outbound link across Instagram DMs, WhatsApp broadcasts/outreach, LinkedIn messages, cold email, and Google Business Profile links.

## Allowed Parameters

| Parameter | Allowed Values | Notes |
| --- | --- | --- |
| `utm_source` | `ig` \| `wa` \| `li` \| `email` \| `gmb` | Outreach channel or profile source |
| `utm_medium` | `dm` \| `msg` \| `post` \| `outreach` | Delivery mechanism |
| `utm_campaign` | `tn-launch-dec26` | Sprint / monthly wave identifier |
| `utm_content` | `<vertical>-<variant>` | e.g. `dental-a`, `dental-b`, `interior-a`, `clinic-pilot` |
| `utm_term` | Optional keyword / audit ref | Captured when present |

## Examples

- **Clinic Instagram DM (WhatsApp Conversion Ops):**  
  `https://veqtro.vercel.app/whatsapp-conversion-ops?utm_source=ig&utm_medium=dm&utm_campaign=tn-launch-dec26&utm_content=clinic-a`
- **WhatsApp Outreach to Interior Studio (Home / Estimator):**  
  `https://veqtro.vercel.app/?utm_source=wa&utm_medium=msg&utm_campaign=tn-launch-dec26&utm_content=interior-a#estimator`
- **Cold Email to Clinic Owner (WhatsApp Conversion Ops):**  
  `https://veqtro.vercel.app/whatsapp-conversion-ops?utm_source=email&utm_medium=outreach&utm_campaign=tn-launch-dec26&utm_content=dental-b`
- **LinkedIn Post CTA (Paid Ads & Maps SEO):**  
  `https://veqtro.vercel.app/paid-ads-maps-seo?utm_source=li&utm_medium=post&utm_campaign=tn-launch-dec26&utm_content=local-seo-a`
- **Google Business Profile Website Link:**  
  `https://veqtro.vercel.app/?utm_source=gmb&utm_medium=post&utm_campaign=tn-launch-dec26&utm_content=chennai-gbp`

## Automatic Attribution Capture
All pages (`index.html` and the 4 service/vertical pages) capture `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `referrer`, `landing_path`, and `industry` (from `?industry=` or `<body data-industry>`) on form load and attach them to `/api/lead` JSON payloads.
