# Iteration 2 Event API Report

| Scenario | Expected | Evidence |
|---|---:|---|
| Unauthorized create rejected | 401 | unauthorized.json |
| Create draft | 201 | create.json |
| Owner event list | 200 | mine.json |
| Draft hidden publicly | 404 | draft-public.json |
| Publish owned event | 201 | publish.json |
| Public detail with query parameters | 200 | public-detail.json |
| Public search list | 200 | public-list.json |

All API scenarios passed in the Docker stack. Authorization headers are redacted from application logs.
