import {expect,test} from 'vitest'
import {filterGalas,seatsLeft} from './lib'
import {galas} from './data/galas'
test('search and cause filter',()=>{expect(filterGalas(galas,{q:'dhaka'})).toHaveLength(2);expect(filterGalas(galas,{cause:'Health'})[0].id).toBe(3)})
test('sort by price',()=>expect(filterGalas(galas,{sort:'price'})[0].price).toBe(1020))
test('booked seats reduce availability',()=>expect(seatsLeft(galas[0],[{galaId:1,seats:3}])).toBe(117))
test('reminders cover saved future galas only',async()=>{const {reminders}=await import('./lib');expect(reminders(galas,[],[1],new Date('2027-02-01'))).toHaveLength(1);expect(reminders(galas,[],[1],new Date('2027-03-01'))).toHaveLength(0)})
