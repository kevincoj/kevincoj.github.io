const {test,expect}=require('@playwright/test');
test('Speedate GIF plays on demand and details expand inline without duplicate demos',async({page})=>{
 const errors=[];const gifs=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().endsWith('/speedate/demo.gif'))gifs.push(r.url())});
 await page.goto('/');const project=page.locator('#speedate');const panel=page.locator('#speedate-demo');const poster=panel.locator('img');
 await panel.scrollIntoViewIfNeeded();await expect(panel.getByRole('button',{name:'Play Speedate demo',exact:true})).toBeVisible();expect(gifs).toEqual([]);
 await panel.getByRole('button',{name:'Play Speedate demo',exact:true}).click();await expect(poster).toHaveAttribute('src',/demo.gif$/);await expect.poll(()=>poster.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);
 await panel.getByRole('button',{name:'Pause Speedate demo',exact:true}).click();await expect(poster).toHaveAttribute('src',/before-after.png$/);
 await project.getByRole('button',{name:/Project details/}).click();await expect(project.locator('details')).toHaveAttribute('open','');await expect(page.locator('#speedate-details')).toContainText('Apple’s Vision framework');await expect(project.locator('details video')).toHaveCount(0);await expect(project.locator('details img')).toHaveCount(2);await expect(project.locator('details img').first()).toHaveAttribute('alt',/Syllabus to calendar in four steps/);await expect(page).not.toHaveURL(/speedate.html/);
 await project.getByRole('button',{name:/Close details/}).click();await expect(project.locator('details')).not.toHaveAttribute('open','');
 for(const width of [1440,390,320]){await page.setViewportSize({width,height:900});await project.scrollIntoViewIfNeeded();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);}
 await panel.getByRole('button',{name:'Play Speedate demo',exact:true}).click();await page.emulateMedia({reducedMotion:'reduce'});await expect(poster).toHaveAttribute('src',/before-after.png$/);expect(errors).toEqual([]);
});
