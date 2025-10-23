/*********************************************************************
 * Functionalities of the "Search bar with Filters" page
 * 
 * @author (Anyanwu Benedict Chuwkwuemeka)
 * @version 0.01
*********************************************************************/


const catalogItems = 
[
    {
        ctg_id: `dfrgeefdsdx`,
        ctg_name: `Black high-heel shoes`,
        ctg_cost: 120,
        ctg_dpmt: `footwear`,
        ctg_img: `images/1.jpg`,
    },
    {
        ctg_id: `2e2cww2cqcve`,
        ctg_name: `Blue-plaid long sleeve shirt`,
        ctg_cost: 45,
        ctg_dpmt: `shirt`,
        ctg_img: `images/2.jpg`,
    },
    {
        ctg_id: `4v34et3vtb4rtfyy8`,
        ctg_name: `Red turtle-neck sweater`,
        ctg_cost: 40,
        ctg_dpmt: `sweatshirt`,
        ctg_img: `images/3.jpg`,
    },
    {
        ctg_id: `5t43wsdf0293ese32q`,
        ctg_name: `Solid Winter boots`,
        ctg_cost: 67,
        ctg_dpmt: `footwear`,
        ctg_img: `images/4.jpg`,
    },
    {
        ctg_id: `fesdfdeq3ws2ws`,
        ctg_name: `Blue ripped jeans (slim-fit)`,
        ctg_cost: 69,
        ctg_dpmt: `jeans`,
        ctg_img: `images/5.jpg`,
    },
    {
        ctg_id: `3revtb4e21tby536t`,
        ctg_name: `Light grey hoodie`,
        ctg_cost: 35,
        ctg_dpmt: `sweatshirt`,
        ctg_img: `images/6.jpg`,
    },
];


window.addEventListener("load", () => 
{
    const catalogGrid = document.querySelector(".catalog");

    catalogGrid.innerHTML = catalogItems.map((item) => 
    {
        return `
            <div class="ctg_item" id="${item.ctg_id}" data-dpmt="${item.ctg_dpmt}">
                <div class="ctg_card">
                    <div class="ctg_img">
                        <img src="${item.ctg_img}" alt="image of ${item.ctg_name}" class="ctg_src">
                    </div>
                    <div class="ctg_info">
                        <h4 class="ctg_name">${item.ctg_name}</h4>
                        <p class="ctg_cost">$${item.ctg_cost}</p>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    // Definitions
    const search_fld = document.querySelector("#search_fld_id");
    const search_clr = document.querySelector(".search_clr_btn");
    const search_go = document.querySelector(".search_go_btn");
    const dpmt_btns = document.querySelectorAll(".filter_item");
    const cards = document.querySelectorAll(".ctg_item");

    // Filter by department
    dpmt_btns.forEach((btn) => 
    {
        btn.addEventListener("click", () => 
        {
            // Apply filter if not selected
            if(!(btn.classList.contains("selected")))
            {
                const dpmt = btn.querySelector(".filter_txt")?.textContent?.trim()?.toLowerCase();

                cards.forEach((card) => 
                {
                    if((card.getAttribute("data-dpmt") !== dpmt))
                    {
                        if(!(card.classList.contains("hide"))) card.classList.add("hide");
                    }
                    else
                    {
                        if((card.classList.contains("hide"))) card.classList.remove("hide");
                    }
                });

                dpmt_btns.forEach((prevBtn) => 
                {
                    if((prevBtn.classList.contains("selected"))) prevBtn.classList.remove("selected");
                });

                if(!(btn.classList.contains("selected"))) btn.classList.add("selected");
            }
            else
            {
                cards.forEach((card) => 
                {
                    if((card.classList.contains("hide"))) card.classList.remove("hide");
                });

                dpmt_btns.forEach((prevBtn) => 
                {
                    if((prevBtn.classList.contains("selected"))) prevBtn.classList.remove("selected");
                });

                if((btn.classList.contains("selected"))) btn.classList.remove("selected");
            }
        });
    });

    // Filter by name
    search_fld.addEventListener("input", (e) => 
    {
        const inpVal = search_fld.value?.toString()?.trim()?.toLowerCase() || "";
        
        if((inpVal !== ""))
        {
            cards.forEach((card) => 
            {
                const nameVal = card.querySelector(".ctg_name")?.textContent?.trim()?.toLowerCase();
                const costVal = card.querySelector(".ctg_cost")?.textContent?.trim()?.toLowerCase();

                if(!(nameVal.includes(inpVal)) && !(costVal.includes(inpVal)))
                {
                    if(!(card.classList.contains("hide"))) card.classList.add("hide");
                }
                else
                {
                    if((card.classList.contains("hide"))) card.classList.remove("hide");
                }
            });
        }
        else
        {
            cards.forEach((card) => 
            {
                if((card.classList.contains("hide"))) card.classList.remove("hide");
            });
        }

        (inpVal.length > 0) ? search_clr.classList.add("active") : search_clr.classList.remove("active")

        dpmt_btns.forEach((prevBtn) => 
        {
            if((prevBtn.classList.contains("selected"))) prevBtn.classList.remove("selected");
        });
    });

    // Clears the search field and filters
    search_clr.addEventListener("click", () => 
    {
        search_clr.classList.remove("active");

        search_fld.value = "";

        dpmt_btns.forEach((prevBtn) => 
        {
            if((prevBtn.classList.contains("selected"))) prevBtn.classList.remove("selected");
        });

        cards.forEach((card) => 
        {
            if((card.classList.contains("hide"))) card.classList.remove("hide");
        });
    });
});