# How the library stays current

[Library plan](../README.md) · [Data guide](contract.md)

An editor’s first question is whether a change will help someone understand how a domain works. A new source might clarify an existing explanation, reveal a missing role or suggest an important variation. Often the right decision is to leave the model alone.

## How to research a domain

| Source | How an editor uses it |
| --- | --- |
| Public agency process guides | Establish the everyday sequence of work and the terms that practitioners use. |
| Forms, handbooks and published reports | Find the information people prepare, the decisions they make and the records they exchange. |
| Named public agency examples | Illustrate one way an organization carries out the work. Explain the scope and date. |
| Public requests for information | Notice a topic worth investigating. Look for independent support before adding it to a reference model. |
| Vendor documentation | Verify a product feature within a proposed implementation. Describe any design work that remains. |
| Practitioner feedback | Check the sequence, responsibilities and language. Ask which parts are common and which depend on local practice. |

For example, a public request for information might mention comparing funding alternatives. That gives an editor a useful question. How do budget analysts help leaders choose among spending priorities? The editor checks planning guides and asks a practitioner how teams usually compare figures. If those sources support the idea, the editor can improve the explanation of budget review and the analyst’s role. A particular agency deadline or approval chain stays out of the common process.

The editor starts with sources such as [USA.gov’s budget overview](https://www.usa.gov/federal-budget-process), [the Grants.gov lifecycle](https://grants.gov/learn-grants/grants-101/the-grant-lifecycle), [USAJOBS](https://www.usajobs.gov/) and [FOIA.gov’s frequently asked questions](https://www.foia.gov/faq.html). For a claim about a specific obligation, the reviewer checks the applicable provision, edition and jurisdiction.

## Writing for a reader who is new to the subject

- Begin with the purpose of the work. Explain how it usually unfolds before describing a variation.
- Name the person or system doing the work. Use complete sentences and explain unfamiliar terms the first time they appear.
- Follow one concrete example through the process. Show how one person uses what another person prepared.
- Describe a persona through responsibilities, decisions and information needs. Leave invented biographies and unnecessary personal details out.
- Explain each technical choice in the context of the work. For example, “Dataverse stores each version of a budget request. An analyst can compare the amounts in two versions and see which programs changed.”
- Give each proposed measure a purpose and a way to collect it. Label fictional values, proposed designs and named examples clearly.
- Ask a reader to explain the process back in their own words. If the reader cannot tell who does what, revise the passage.

## Proposed editorial automation

| When | What the automation does | Who decides |
| --- | --- | --- |
| Weekly and on demand | Check an approved list of public guides, agency publications and product pages. Detect changed sections, broken links and new editions. | The domain editor selects changes to investigate. |
| When someone nominates an idea | Find related processes, roles and capabilities. Prepare a short research question and list independent sources that may answer it. | The editor decides whether the suggestion merits research. |
| After the editor selects a topic | An optional AI assistant drafts a focused edit with citations and shows which other domains use the same capability. | A practitioner checks the meaning. A technical reviewer checks product claims when needed. |
| On each pull request | Validate the model, compare it with the previous release and preview the changed pages. Check for broken links, confusing terms and mismatched shared definitions. | A maintainer reviews the public wording and approves the change. |
| On an approved release | Build the static pages, search index, versioned data and change notes together. Deploy them to GitHub Pages and verify the public downloads. | The release owner follows up on failed checks or corrections. |
| Monthly | Summarize overdue reviews, sources that repeatedly fail and gaps that readers have reported. | The editor prioritizes work by its value to readers. |

These jobs are proposed. The prototype runs locally. Start with manual source nomination and review. Add automatic research suggestions once editors have examples of changes they accepted and rejected.

### What the editor keeps behind the scenes

The source register records the publisher, address, edition, date checked, owner and review interval. A candidate edit records the source passage, what it supports, affected IDs, proposed wording, decision and reason. Keep the editorial queue separate from public downloads. A repeated suggestion should reopen only if the evidence changes.

Use a restricted workspace for unreviewed input. Check attribution and permission to reuse content before creating any public issue, commit or pull request. Keep private engagement data, raw attachments and credentials out of the repository, build logs and generated pages. The library receives no automatic feed from Architect Studio.

If editors later want to discover ideas through [SAM.gov’s public opportunities API](https://open.gsa.gov/api/get-opportunities-public-api/), keep that search separate from publication. The API needs a key, uses pagination and provides the latest active version. A new notice can add a research question to the queue. It cannot change a public record on its own.

### Publication and recovery

Use a scheduled GitHub Actions workflow with a manual rerun option. Retain the last successful check and retry failed sources. [Scheduled workflows can be delayed](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule), so a missed run should leave the previous checkpoint intact.

Use read-only validation on pull requests. Give the deployment job alone the permissions needed to publish the site. Follow the [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and upload only the generated public directory. Check the project path, keyboard navigation, mobile rendering, links between roles and processes, and consistency between downloads and pages.

After publication, fetch the catalog, a domain page, and the current and previous data files. Compare the files with the release manifest. If verification fails, restore the prior working version and issue a correction. For material that should never have been public, withdraw affected files and follow the publisher’s incident process.

A successful first trial should handle an unchanged page without a duplicate suggestion, flag a revised guide for review and publish an approved clarification to a shared capability across every affected model.
