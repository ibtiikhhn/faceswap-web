import { it, expect } from 'vitest';
import { testD1 } from './helpers/d1';
import { listSwaps, formatSwapJob } from '@/server/swaps/service';

it('paginates owned creations consistently in both directions and exposes input photos', async () => {
  const db = testD1();
  try {
    db.sqlite.exec("INSERT INTO app_users(id,email) VALUES ('owner','owner@example.test'),('other','other@example.test')");
    for (const kind of ['source','target','result']) {
      db.sqlite.prepare('INSERT INTO app_assets(id,user_id,kind,object_key,content_type,width,height,byte_count) VALUES (?,?,?,?,?,?,?,?)').run(kind,'owner',kind,kind,'image/png',10,10,100);
    }
    const insert = db.sqlite.prepare("INSERT INTO app_swap_jobs(id,user_id,source_asset_id,target_asset_id,result_asset_id,state,request_key,created_at) VALUES (?,?,'source','target','result','succeeded',?,?)");
    for (let n=1;n<=5;n++) insert.run(String(n),'owner',String(n),'2026-12-01T00:00:00.000Z');
    insert.run('private','other','private','2026-12-02T00:00:00.000Z');
    const first = await listSwaps(db,{userId:'owner'},2);
    const second = await listSwaps(db,{userId:'owner'},2,{offset:2});
    expect(first.rows.map(r=>r.id)).toEqual(['5','4']);
    expect(second.rows.map(r=>r.id)).toEqual(['3','2']);
    expect((await listSwaps(db,{userId:'owner'},2,{sort:'oldest'})).rows.map(r=>r.id)).toEqual(['1','2']);
    expect((await listSwaps(db,{},12)).rows).toEqual([]);
    expect(formatSwapJob(first.rows[0] as any)).toMatchObject({sourceAssetId:'source',targetAssetId:'target',resultAssetId:'result'});
    db.sqlite.exec("UPDATE app_assets SET status='deleted' WHERE id='result'");
    expect(formatSwapJob((await listSwaps(db,{userId:'owner'},1)).rows[0] as any).resultAssetId).toBeNull();
  } finally { await db.close(); }
});
